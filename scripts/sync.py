"""Generate a fresh Pages snapshot using public GitHub data only; no commits."""
from __future__ import annotations
import argparse, base64, json, os, shutil, urllib.request, urllib.error, urllib.parse
from datetime import datetime, timezone
from pathlib import Path
from io import BytesIO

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
        langs=fetch(path) if not r["fork"] else {}
        if not isinstance(langs,dict) or any(not isinstance(n,int) or n<0 for n in langs.values()):
            raise ValueError("Invalid language data")
        result.append({"name":r["name"],"description":r["description"] or "","url":r["html_url"],
                       "homepage":r["homepage"] or "","archived":r["archived"],"fork":r["fork"],
                       "language":r["language"] or "","languages":[{"name":k,"bytes":v} for k,v in sorted(langs.items(),key=lambda z:-z[1])],
                       "topics":r.get("topics",[]),"pushedAt":r["pushed_at"],"stars":r["stargazers_count"],
                       "defaultBranch":r["default_branch"]})
    return {"account":OWNER,"avatar":user["avatar_url"],"profile":user["html_url"],
            "updatedAt":datetime.now(timezone.utc).isoformat(),"publicCount":user["public_repos"],"repositories":result}

def build(out, offline=False):
    if out.resolve()==ROOT:raise ValueError("Use a separate output directory")
    for n in ["assets","data"]:shutil.copytree(ROOT/n,out/n,dirs_exist_ok=True)
    shutil.copyfile(ROOT/"index.html",out/"index.html")
    (out/".nojekyll").touch()
    if offline:return
    data=get_data()
    (out/"data"/"projects.json").write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    # Optional screenshots follow known public repository paths automatically;
    # if a path disappears, retain the previous verified preview, not private files.
    from PIL import Image
    featured=json.loads((ROOT/"data"/"featured.json").read_text())
    repos={r["name"]:r for r in data["repositories"] if not r["fork"]}
    for name,meta in featured.items():
        if name not in repos or "previewPath" not in meta:continue
        p=urllib.parse.quote(meta["previewPath"],safe="/")
        query=urllib.parse.urlencode({"ref":repos[name]["defaultBranch"]})
        try:
            item=fetch(f"/repos/{OWNER}/{urllib.parse.quote(name,safe='')}/contents/{p}?{query}")
            if item.get("type")!="file" or item.get("encoding")!="base64" or item.get("size",0)>5_000_000:continue
            image=Image.open(BytesIO(base64.b64decode(item["content"]))).convert("RGB")
            image.thumbnail((1200,850));image.save(out/meta["preview"],quality=84)
        except (urllib.error.HTTPError,ValueError,OSError) as exc:print("Retaining known preview:",name,type(exc).__name__)
    print("Verified",len(data["repositories"]),"public repos; generated",data["updatedAt"])
if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("--out",type=Path,default=ROOT/"dist");p.add_argument("--offline",action="store_true");a=p.parse_args()
    a.out.mkdir(parents=True,exist_ok=True);build(a.out,a.offline)
