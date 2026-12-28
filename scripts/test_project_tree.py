"""Contract tests for the generated public README tree."""
import json
import unittest
from pathlib import Path

from project_tree import parse_readme

ROOT=Path(__file__).resolve().parents[1]

class TreeTests(unittest.TestCase):
    def test_nested_details_and_deduplication(self):
        text = """<details>
<summary>Data Science</summary>
<details>
<summary>Applied ML</summary>
| [Example](https://github.com/DarkSwordman999/Example) | A |
| [Duplicate](https://github.com/DarkSwordman999/example) | B |
| [External](https://github.com/someone/other) | C |
</details>
### Backend
| [Second](https://github.com/DarkSwordman999/second) | B |
</details>"""
        rows=parse_readme(text)
        self.assertEqual(len(rows),2)
        self.assertEqual(rows[0]["path"],["Data Science","Applied ML"])
        self.assertEqual(rows[1]["path"],["Data Science","Backend"])

    def test_committed_bilingual_snapshot(self):
        data=json.loads((ROOT/"data/project-tree.json").read_text(encoding="utf-8"))
        self.assertEqual({r["repo"] for r in data["ru"]},{r["repo"] for r in data["en"]})
        self.assertTrue(any(r["repo"]=="TAXI-db" for r in data["ru"]))
        self.assertTrue(all(r["path"] for rows in data.values() for r in rows))

if __name__=="__main__":unittest.main()
