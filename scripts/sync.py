"""Generate a fresh Pages snapshot using public GitHub data only; no commits."""
from __future__ import annotations
import argparse, base64, json, os, shutil, urllib.request, urllib.error, urllib.parse
from datetime import datetime, timezone
from pathlib import Path, PurePosixPath
from io import BytesIO
from project_tree import parse_readme

OWNER = "DarkSwordman999"
ROOT = Path(__file__).resolve().parents[1]
API = "https://api.github.com"
def fetch(path):
    if not path.startswith("/"):
        raise ValueError("relative GitHub API path required")
    headers={"Accept":"application/vnd.github+json","User-Agent":"DarkSwordman999-portfolio"}
    if os.getenv("GITHUB_TOKEN"):headers["Authorization"]="Bearer "+os.environ["GITHUB_TOKEN"]
    with urllib.request.urlopen(urllib.request.Request(API+path,headers=headers),timeout=30) as resp:
        return json.load(resp)

def get_data():
    user=fetch("/users/"+OWNER)
    rows=[]
    for page in range(1,21):
        chunk=fetch(f"/users/{OWNER}/repos?type=owner&per_page=100&page={page}")
        if not isinstance(chunk,list):raise ValueError("Invalid repo page")
        rows.extend(chunk)
        if len(chunk)<100:break
    else:raise ValueError("Repository pagination limit exceeded")
    if len(rows)!=user["public_repos"] or any(r["private"] or r["owner"]["login"].lower()!=OWNER.lower() for r in rows):
        raise ValueError("Public repo list incomplete or invalid")
    result=[]
    for r in rows:
        path=f"/repos/{OWNER}/{urllib.parse.quote(r['name'],safe='')}/languages"
        langs=fetch(path) if not r["fork"] or r["name"]=="md2docx-math" else {}
        if not isinstance(langs,dict) or any(not isinstance(n,int) or n<0 for n in langs.values()):
            raise ValueError("Invalid language data")
        result.append({"name":r["name"],"description":r["description"] or "","url":r["html_url"],
                       "homepage":r["homepage"] or "","archived":r["archived"],"fork":r["fork"],
                       "language":r["language"] or "","languages":[{"name":k,"bytes":v} for k,v in sorted(langs.items(),key=lambda z:-z[1])],
                       "topics":r.get("topics",[]),"pushedAt":r["pushed_at"],"stars":r["stargazers_count"],
                       "defaultBranch":r["default_branch"]})
    return {"account":OWNER,"avatar":user["avatar_url"],"profile":user["html_url"],
            "updatedAt":datetime.now(timezone.utc).isoformat(),"publicCount":user["public_repos"],"repositories":result}

def public_content(repo, path, max_bytes):
    """Read an owned public repository's content by observed default branch."""
    name=urllib.parse.quote(repo["name"],safe="")
    query=urllib.parse.urlencode({"ref":repo["defaultBranch"]})
    item=fetch(f"/repos/{OWNER}/{name}/contents/{urllib.parse.quote(path,safe='/')}?{query}")
    if not isinstance(item,dict) or item.get("type")!="file" or item.get("encoding")!="base64" or not 0<=item.get("size",max_bytes+1)<=max_bytes:
        raise ValueError("Invalid public content")
    content=base64.b64decode(item["content"])
    if len(content)>max_bytes:raise ValueError("Public content too large")
    return content

def safe_path(value, extensions=None):
    if not isinstance(value,str) or not value or len(value)>180 or any(ch in value for ch in ("\\",":","?","#","%")):
        return None
    path=PurePosixPath(value)
    if not path.parts or path.is_absolute() or ".." in path.parts or path.parts[0]!="docs":return None
    if extensions and path.suffix.lower() not in extensions:return None
    return path.as_posix()

def validate_manifest(raw, repo):
    """Data-only manifest, no HTML, external links, or arbitrary local write paths."""
    if not isinstance(raw,dict):raise ValueError("Invalid portfolio manifest")
    title=raw.get("title")
    category=raw.get("category")
    if not isinstance(title,str) or not 1<=len(title.strip())<=90 or category not in {"ml","data","desktop","enterprise","backend","other"}:
        raise ValueError("Invalid portfolio title/category")
    meta={"title":title.strip(),"category":category,"showcase":True}
    for key in ("ru","en","detailRu","detailEn","whyRu","whyEn"):
        value=raw.get(key)
        if isinstance(value,str) and 1<=len(value)<=500:meta[key]=value
    for required in ("ru","en","whyRu","whyEn"):
        if required not in meta:raise ValueError("Missing bilingual portfolio description")
    evidence=safe_path(raw.get("evidence"),{".md",".pdf",".json"})
    if evidence:meta["evidence"]=evidence
    preview=safe_path(raw.get("previewPath"),{".png",".jpg",".jpeg",".webp"})
    if preview:
        safe_name=repo["name"]
        if not safe_name.replace("-","").replace("_","").replace(".","").isalnum():raise ValueError("Invalid repository name")
        meta["previewPath"]=preview
        meta["preview"]=f"assets/repo-{safe_name.lower()}.webp"
    return meta

def build(out, offline=False):
    if out.resolve()==ROOT:raise ValueError("Use a separate output directory")
    for n in ["assets","data"]:shutil.copytree(ROOT/n,out/n,dirs_exist_ok=True)
    shutil.copyfile(ROOT/"index.html",out/"index.html")
    (out/".nojekyll").touch()
    if offline:return
    data=get_data()
    (out/"data"/"projects.json").write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    # Refresh the public README hierarchy. A network failure retains the
    # committed bilingual snapshot; live catalog still includes new projects.
    try:
        profile = next(r for r in data["repositories"] if r["name"].casefold()==OWNER.casefold())
        tree = {lang:parse_readme(public_content(profile,filename,500_000).decode("utf-8-sig"))
                for lang,filename in (("ru","README.md"),("en","README.en.md"))}
        (out/"data"/"project-tree.json").write_text(json.dumps(tree,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    except (StopIteration,urllib.error.HTTPError,ValueError,OSError,TypeError) as exc:
        print("Retaining project tree snapshot:",type(exc).__name__)
    # Optional screenshots follow known public repository paths automatically;
    # if a path disappears, retain the previous verified preview, not private files.
    from PIL import Image
    featured=json.loads((ROOT/"data"/"featured.json").read_text(encoding="utf-8"))
    repos={r["name"]:r for r in data["repositories"] if not r["fork"] or (r["name"]=="md2docx-math" and featured.get(r["name"],{}).get("allowFork") is True)}
    for name,repo in repos.items():
        if name in featured or repo.get("archived") or "portfolio-showcase" not in repo.get("topics",[]):continue
        try:
            manifest=json.loads(public_content(repo,"docs/portfolio.json",32_000))
            featured[name]=validate_manifest(manifest,repo)
        except (urllib.error.HTTPError,ValueError,OSError,TypeError) as exc:
            print("Portfolio manifest unavailable:",name,type(exc).__name__)
    for name,meta in featured.items():
        if name not in repos or "previewPath" not in meta:continue
        try:
            content=public_content(repos[name],meta["previewPath"],5_000_000)
            image=Image.open(BytesIO(content)).convert("RGB")
            image.thumbnail((1200,850));image.save(out/meta["preview"],quality=84)
        except (urllib.error.HTTPError,ValueError,OSError) as exc:
            print("Retaining known preview:",name,type(exc).__name__)
            if not (out/meta["preview"]).is_file():meta.pop("preview",None)
    (out/"data"/"featured.json").write_text(json.dumps(featured,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print("Verified",len(data["repositories"]),"public repos; generated",data["updatedAt"])
if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("--out",type=Path,default=ROOT/"dist");p.add_argument("--offline",action="store_true");a=p.parse_args()
    a.out.mkdir(parents=True,exist_ok=True);build(a.out,a.offline)
