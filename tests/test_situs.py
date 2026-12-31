import json
import re
import unittest
from pathlib import Path


AKAR = Path(__file__).resolve().parent.parent


class UjiSitus(unittest.TestCase):
    def test_semua_json_valid(self):
        for jalur in (AKAR / "data").glob("*.json"):
            with self.subTest(file=jalur.name):
                self.assertIsInstance(json.loads(jalur.read_text(encoding="utf-8")), list)

    def test_tautan_lokal_tersedia(self):
        pola = re.compile(r'(?:href|src)="(/[^"#]+)"')
        hilang = []
        for jalur in AKAR.rglob("*.html"):
            if ".git" in jalur.parts:
                continue
            for tautan in pola.findall(jalur.read_text(encoding="utf-8", errors="replace")):
                target = AKAR / tautan.lstrip("/")
                if tautan.endswith("/"):
                    target /= "index.html"
                if not target.exists():
                    hilang.append(f"{jalur.relative_to(AKAR)} -> {tautan}")
        self.assertEqual(hilang, [])

    def test_halaman_utama_memiliki_proyek_unggulan(self):
        isi = (AKAR / "index.html").read_text(encoding="utf-8")
        self.assertIn('id="proyek"', isi)
        self.assertIn('data-unggulan="true"', isi)

    def test_proyek_unggulan_tersedia(self):
        proyek = json.loads((AKAR / "data/proyek.json").read_text(encoding="utf-8"))
        self.assertTrue(any(item.get("unggulan") for item in proyek))


if __name__ == "__main__":
    unittest.main()
