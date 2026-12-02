"""Restore the sources listed in media.json into video/public."""
import hashlib
import json
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import urlopen

CHAPTER = Path(__file__).resolve().parent
PUBLIC = CHAPTER.parents[3] / "public/projects/deepwater-sharks/ch03"


def git_blob_id(data):
    return hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest()


def restore(asset):
    target = PUBLIC / asset["file"]
    if "source" in asset:
        if target.is_file() and hashlib.sha256(target.read_bytes()).hexdigest() == asset["sha256"]:
            return
        raise ValueError(f"Place the original at {target}. Source: {asset['source']}")
    if target.is_file() and git_blob_id(target.read_bytes()) == asset["sha"]:
        return
    with urlopen(asset["url"], timeout=90) as response:
        data = response.read()
    if git_blob_id(data) != asset["sha"]:
        raise ValueError(f"Git blob hash mismatch: {target.name}")
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)


if __name__ == "__main__":
    with ThreadPoolExecutor(max_workers=6) as pool:
        list(pool.map(restore, json.loads((CHAPTER / "media.json").read_text())))
    subprocess.run([
        "ffmpeg", "-v", "error", "-y", "-ss", "0.27", "-i", str(PUBLIC / "voice.wav"),
        "-af", "atempo=1.11", "-c:a", "pcm_s16le", str(PUBLIC / "voice-edit.wav"),
    ], check=True)
