"""Generate the branded project cover cards in public/projects/{slug}.webp.

Each cover is a designed card (not a fake screenshot): the project's category
accent from src/data/accents.ts, an outlined serif monogram, category/status/
year, the project name, and its top technologies.

Usage (from the repo root, needs Python + Pillow and Chrome or Edge):
    python scripts/generate-covers.py              # only projects with no cover yet
    python scripts/generate-covers.py --all        # regenerate every cover
    python scripts/generate-covers.py trado-erp    # specific slugs

If a real screenshot ever exists for a project, drop it at the same path
instead; nothing else in the site needs to change.
"""

from __future__ import annotations

import html
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "projects"
FONTS = ROOT / "node_modules" / "@fontsource"
SCREENS = ROOT / "scripts" / "screens"  # written by capture-screens.mjs
WIDTH, HEIGHT = 1200, 1500

BROWSERS = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    "google-chrome",
    "chromium",
    "chromium-browser",
]


def accents() -> dict[str, str]:
    """Mirror src/data/accents.ts so covers always match the live card accent."""
    source = (ROOT / "src" / "data" / "accents.ts").read_text(encoding="utf-8")

    def array(name: str) -> list[str]:
        block = re.search(rf"const {name}(?:: \w+\[\])? = \[(.*?)\];", source, re.S)
        assert block, name
        return re.findall(r'"([^"]+)"', block.group(1))

    mapping: dict[str, str] = {}
    for palette, categories in (("OFFICER", "OFFICER_CATEGORIES"), ("BUILDER", "BUILDER_CATEGORIES")):
        colors = array(palette)
        for index, category in enumerate(array(categories)):
            mapping[category] = colors[index % len(colors)]
    return mapping


def projects() -> list[dict]:
    source = (ROOT / "src" / "data" / "projects.ts").read_text(encoding="utf-8")
    items = []
    for chunk in re.split(r"\n  \{\n    id: ", source)[1:]:
        def field(name: str) -> str:
            match = re.search(rf'\n    {name}: "([^"]*)"', chunk)
            return match.group(1) if match else ""

        tech = re.search(r"\n    tech: \[(.*?)\]", chunk)
        items.append(
            {
                "slug": field("slug"),
                "name": field("name"),
                "category": field("category"),
                "status": field("status"),
                "year": field("year"),
                "tech": re.findall(r'"([^"]+)"', tech.group(1)) if tech else [],
            }
        )
    return [item for item in items if item["slug"]]


def monogram(name: str) -> str:
    words = [word for word in re.split(r"\s+", name) if word[:1].isalnum()]
    if len(words) >= 2:
        return (words[0][0] + words[1][0]).upper()
    return name[:2].upper()


def font(family: str, weight: int) -> str:
    return (FONTS / family / "files" / f"{family}-latin-{weight}-normal.woff2").as_uri()


def page(project: dict, accent: str) -> str:
    e = html.escape
    tech = "".join(f"<span>{e(t)}</span>" for t in project["tech"][:4])
    name = project["name"]
    size = 96 if len(name) <= 22 else 80 if len(name) <= 30 else 66
    screen = SCREENS / f"{project['slug']}.png"
    if screen.exists():
        art = f'<div class="stage"><div class="phone"><img src="{screen.as_uri()}"></div></div>'
        size = min(size, 62)
    else:
        art = f'<div class="mono">{e(monogram(name))}</div>'
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face {{ font-family: Fraunces; font-weight: 600; src: url({font('fraunces', 600)}); }}
@font-face {{ font-family: Fraunces; font-weight: 700; src: url({font('fraunces', 700)}); }}
@font-face {{ font-family: Inter; font-weight: 500; src: url({font('inter', 500)}); }}
@font-face {{ font-family: Inter; font-weight: 600; src: url({font('inter', 600)}); }}
* {{ box-sizing: border-box; margin: 0; }}
html, body {{ width: {WIDTH}px; height: {HEIGHT}px; overflow: hidden; background: #0c0c0c; }}
body {{
  position: relative; font-family: Inter, sans-serif; color: #e8edf1;
  background:
    radial-gradient(circle at 80% 14%, color-mix(in srgb, {accent} 42%, transparent) 0, transparent 40%),
    radial-gradient(circle at 6% 100%, color-mix(in srgb, {accent} 22%, transparent) 0, transparent 34%),
    #0c0c0c;
}}
body::before {{
  content: ""; position: absolute; inset: 0;
  background-image: radial-gradient(rgba(255,255,255,0.09) 1.2px, transparent 1.4px);
  background-size: 34px 34px;
  mask-image: linear-gradient(180deg, #000 0%, rgba(0,0,0,0.35) 100%);
}}
.card {{
  position: absolute; inset: 40px; border-radius: 48px;
  border: 2px solid rgba(255,255,255,0.14);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, {accent} 18%, transparent);
  padding: 52px; display: flex; flex-direction: column;
}}
.top {{ display: flex; justify-content: space-between; align-items: center; }}
.pill {{
  padding: 16px 28px; border-radius: 999px; border: 2px solid rgba(255,255,255,0.22);
  font-weight: 600; font-size: 25px; letter-spacing: 0.14em; text-transform: uppercase; color: #d7e2ea;
  background: rgba(12,12,12,0.55);
}}
.meta {{ font-weight: 500; font-size: 24px; letter-spacing: 0.08em; color: rgba(215,226,234,0.62); text-transform: uppercase; }}
.meta b {{ color: {accent}; font-weight: 600; }}
.mono {{
  flex: 1; display: grid; place-items: center;
  font-family: Fraunces, serif; font-weight: 700; font-size: 380px; line-height: 1; letter-spacing: -0.02em;
  color: transparent; -webkit-text-stroke: 3px color-mix(in srgb, {accent} 78%, #ffffff);
  text-shadow: 0 0 80px color-mix(in srgb, {accent} 35%, transparent);
}}
.stage {{ flex: 1; display: grid; place-items: center; min-height: 0; }}
.phone {{
  width: 462px; height: 990px; padding: 13px; border-radius: 70px; background: #050505;
  border: 3px solid rgba(255,255,255,0.28);
  box-shadow: 0 40px 90px rgba(0,0,0,0.6), 0 0 120px color-mix(in srgb, {accent} 45%, transparent);
}}
.phone img {{ display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; border-radius: 55px; }}
.rule {{ width: 96px; height: 4px; border-radius: 2px; background: {accent}; margin-bottom: 30px; box-shadow: 0 0 24px {accent}; }}
h1 {{ font-family: Fraunces, serif; font-weight: 700; font-size: {size}px; line-height: 1.04; letter-spacing: -0.01em;
  background: linear-gradient(180deg, #ffffff 0%, #bbccd7 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }}
.tech {{ display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }}
.tech span {{ padding: 10px 18px; border-radius: 12px; font-size: 22px; font-weight: 500; color: rgba(232,237,241,0.82);
  border: 1.5px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.04); }}
</style></head><body><div class="card">
  <div class="top"><span class="pill">{e(project['category'])}</span>
    <span class="meta"><b>{e(project['status'])}</b> &nbsp;·&nbsp; {e(project['year'])}</span></div>
  {art}
  <div class="rule"></div>
  <h1>{e(name)}</h1>
  <div class="tech">{tech}</div>
</div></body></html>"""


def browser() -> str:
    for candidate in BROWSERS:
        if Path(candidate).exists() or shutil.which(candidate):
            return candidate
    sys.exit("Chrome or Edge is required to render covers.")


def render(project: dict, accent: str, exe: str, work: Path) -> None:
    source = work / f"{project['slug']}.html"
    png = work / f"{project['slug']}.png"
    source.write_text(page(project, accent), encoding="utf-8")
    subprocess.run(
        [exe, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
         f"--window-size={WIDTH},{HEIGHT}", "--virtual-time-budget=3000",
         f"--screenshot={png}", source.as_uri()],
        check=True, capture_output=True, timeout=90,
    )
    with Image.open(png) as image:
        image.convert("RGB").crop((0, 0, WIDTH, HEIGHT)).save(OUT / f"{project['slug']}.webp", "WEBP", quality=82, method=6)


def main(argv: list[str]) -> None:
    palette = accents()
    catalog = projects()
    if "--all" in argv:
        selected = catalog
    elif argv:
        selected = [p for p in catalog if p["slug"] in argv]
    else:
        selected = [p for p in catalog if not (OUT / f"{p['slug']}.webp").exists()]
    exe = browser()
    OUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for project in selected:
            render(project, palette.get(project["category"], "#b8b2a3"), exe, Path(tmp))
            print(f"cover: {project['slug']}")
    print(f"{len(selected)} cover(s) written to {OUT}")


if __name__ == "__main__":
    main(sys.argv[1:])
