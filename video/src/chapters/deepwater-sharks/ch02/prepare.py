"""Restore the pinned assets for the final chapter into Remotion's public directory."""
import hashlib
import json
import subprocess
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

CHAPTER = Path(__file__).resolve().parent
PUBLIC = CHAPTER.parents[3] / "public/projects/deepwater-sharks/ch02"


def fetch(item):
    target = PUBLIC / item["file"]
    target.parent.mkdir(parents=True, exist_ok=True)
    def valid(data):
        return hashlib.sha1(b"blob " + str(len(data)).encode() + b"\0" + data).hexdigest() == item["sha"]
    if target.exists() and valid(target.read_bytes()):
        return
    url = f'https://raw.githubusercontent.com/bizonvibe/{item["repo"]}/{item["revision"]}/' + urllib.parse.quote(item["path"])
    data = urllib.request.urlopen(url, timeout=90).read()
    if not valid(data):
        raise ValueError(f'Unexpected data for {target.name}')
    target.write_bytes(data)


def ffmpeg(*args):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, args)], check=True)


if __name__ == "__main__":
    with ThreadPoolExecutor(max_workers=6) as pool:
        list(pool.map(fetch, json.loads((CHAPTER / "media.json").read_text())))
    ffmpeg("-i", PUBLIC / "voice.wav", "-af", "atrim=start=0.26,asetpts=PTS-STARTPTS,atempo=1.15",
           "-c:a", "pcm_s16le", PUBLIC / "voice-edit.wav")
    for name, source, crop in [
        ("isistius-micro.jpg", "cookiecutter-collar-scientific.webp", "crop=956:552:1475:1397"),
        ("dalatias-study.jpg", "kitefin-glow-scientific.webp", "crop=2332:1234:0:0"),
    ]:
        ffmpeg("-i", PUBLIC / "stock" / source, "-vf", crop, "-frames:v", 1, "-q:v", 2, PUBLIC / "stock" / name)
    subprocess.run(["bash", "scripts/sfx.sh"], cwd=CHAPTER.parents[3], check=True)
