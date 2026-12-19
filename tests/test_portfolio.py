import json, re, unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HTML = (ROOT / "index.html").read_text(encoding="utf-8")
JS = (ROOT / "script.js").read_text(encoding="utf-8")

class TestPortfolio(unittest.TestCase):
    def test_local_refs_exist(self):
        refs = re.findall(r'(?:href|src)="(\./[^"#]+)"', HTML)
        self.assertTrue(refs)
        for ref in refs:
            self.assertTrue((ROOT / ref[2:]).exists(), f"referencia em falta: {ref}")

    def test_internal_anchors_exist(self):
        ids = set(re.findall(r'id="([^"]+)"', HTML))
        for anchor in re.findall(r'href="#([^"]+)"', HTML):
            self.assertIn(anchor, ids)

    def test_target_blank_has_noopener(self):
        for tag in re.findall(r'<a [^>]*target="_blank"[^>]*>', HTML):
            self.assertIn('rel="noopener noreferrer"', tag)

    def test_no_old_phone_or_invented_claims(self):
        for banned in ("965563654", "965 563 654", "Hermes", "OpenClaw",
                       "Uni-Event", "ZeroEye", "skill-pct\" data-target"):
            self.assertNotIn(banned, HTML)
            self.assertNotIn(banned, JS)

    def test_current_phone_present(self):
        self.assertIn("351912975305", HTML)

    def test_manifest_valid_and_icons_exist(self):
        manifest = json.loads((ROOT / "manifest.webmanifest").read_text())
        self.assertEqual(manifest["display"], "standalone")
        for icon in manifest["icons"]:
            self.assertTrue((ROOT / icon["src"][2:]).exists())

    def test_service_worker_registered_and_core_exists(self):
        self.assertIn("serviceWorker", JS)
        sw = (ROOT / "sw.js").read_text()
        for ref in re.findall(r"'\./([^']+)'", sw):
            if ref:
                self.assertTrue((ROOT / ref).exists(), ref)

    def test_github_stats_no_invented_fallback(self):
        self.assertNotIn("'48+'", JS)
        self.assertNotIn("'100+'", JS)

if __name__ == "__main__":
    unittest.main()
