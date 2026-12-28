import unittest
from sync import validate_manifest,safe_path

def example():
    return {"title":"New project","category":"desktop","ru":"Описание","en":"Description","whyRu":"Зачем","whyEn":"Why",
            "previewPath":"docs/assets/preview.png","evidence":"docs/REPORT.md"}
class ManifestTests(unittest.TestCase):
    def test_allowed(self):
        meta=validate_manifest(example(),{"name":"quotadeck"})
        self.assertEqual(meta["preview"],"assets/repo-quotadeck.webp")
        self.assertTrue(meta["showcase"])
    def test_untrusted_path(self):
        for path in ["../secret.png","docs/../../secret.png","https://example.com/a.png","docs/a.png?x=3","/etc/passwd","docs\\evil.png"]:
            self.assertIsNone(safe_path(path,{".png"}))
        raw=example();raw["previewPath"]="docs/../../a.png";raw["preview"]="assets/overwrite.webp";raw["demo"]="https://example.invalid";raw["allowFork"]=True
        meta=validate_manifest(raw,{"name":"new"})
        self.assertNotIn("preview",meta);self.assertNotIn("demo",meta);self.assertNotIn("allowFork",meta)
    def test_invalid_category(self):
        raw=example();raw["category"]="unknown"
        with self.assertRaises(ValueError):validate_manifest(raw,{"name":"new"})
if __name__=="__main__":unittest.main()
