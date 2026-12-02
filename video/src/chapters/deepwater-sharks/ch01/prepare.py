"""Restore the sources listed in media.json into video/public."""
import hashlib
import json
import subprocess
import wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import urlopen

CHAPTER = Path(__file__).resolve().parent
PUBLIC = CHAPTER.parents[3] / "public/projects/deepwater-sharks/ch01"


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


def correct_narration():
    # Keep chapter time unchanged. Both splices are in pauses surrounding the sentence.
    source = PUBLIC / "voice-trim-230ms.wav"
    with wave.open(str(source), "rb") as original:
        rate = original.getframerate()
        assert (rate, original.getnchannels(), original.getsampwidth()) == (48000, 1, 2)
        start, end = (round(t * rate) for t in (38.05, 41.45))
        original_before = original.readframes(start)
        original.setpos(end)
        original_after = original.readframes(original.getnframes() - end)
        params = original.getparams()

    take = subprocess.check_output([
        "ffmpeg", "-v", "error", "-i", str(PUBLIC / "voice-smysl.wav"),
        "-af", "atrim=start=0.285:end=4.45,asetpts=PTS-STARTPTS,"
        "aselect='not(between(t,1.425,1.58))',asetpts=N/SR/TB,atempo=1.29,"
        "afade=t=in:d=0.015,afade=t=out:st=3.065:d=0.04,adelay=80,apad",
        "-t", "3.4", "-ac", "1", "-ar", str(rate), "-f", "s16le", "-",
    ])
    if len(take) != (end - start) * 2:
        raise ValueError("Corrected narration must preserve the original duration")
    with wave.open(str(PUBLIC / "voice-corrected.wav"), "wb") as corrected:
        corrected.setparams(params)
        corrected.writeframes(original_before + take + original_after)


if __name__ == "__main__":
    with ThreadPoolExecutor(max_workers=6) as pool:
        list(pool.map(restore, json.loads((CHAPTER / "media.json").read_text())))
    subprocess.run([
        "ffmpeg", "-v", "error", "-y", "-ss", "0.23", "-i", str(PUBLIC / "voice.wav"),
        "-c:a", "pcm_s16le", str(PUBLIC / "voice-trim-230ms.wav"),
    ], check=True)
    correct_narration()
