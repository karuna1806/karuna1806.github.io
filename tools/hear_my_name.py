"""What do speech models write when somebody says "Karunanithi Sellamuthu"?

Sixteen English computer voices on a Mac say it, on a clean line and through a simulated phone
line, and two speech models write it down. That is 64 answers. They are kept in data/heard.js.
The sound itself is not kept or shared, only the words.

Needs macOS and the `ukcb` package from UK Caller Bench, which holds the phone line and the two
speech models. Takes about five minutes.

    python tools/hear_my_name.py > heard.json
"""
import json
import pathlib
import subprocess
import sys
import tempfile

import soundfile as sf
from ukcb.hear import AppleSpeech, WhisperTurbo
from ukcb.phone import CONDITIONS

SAID = "Hello, my name is Karunanithi Sellamuthu."
VOICES = {
    "Daniel": "en-GB", "Eddy (English (UK))": "en-GB", "Flo (English (UK))": "en-GB",
    "Grandma (English (UK))": "en-GB", "Grandpa (English (UK))": "en-GB",
    "Reed (English (UK))": "en-GB", "Rocko (English (UK))": "en-GB",
    "Sandy (English (UK))": "en-GB", "Shelley (English (UK))": "en-GB",
    "Moira": "en-IE", "Karen": "en-AU", "Tessa": "en-ZA", "Samantha": "en-US",
    "Aman": "en-IN", "Rishi": "en-IN", "Tara": "en-IN",
}

clips = []
with tempfile.TemporaryDirectory() as folder:
    for voice, region in VOICES.items():
        path = pathlib.Path(folder) / "said.wav"
        subprocess.run(["say", "-v", voice, "-o", str(path), "--file-format=WAVE",
                        "--data-format=LEI16@48000", SAID], check=True)
        sound, rate = sf.read(path, dtype="float64")
        clips += [(region, line, through(sound, rate)) for line, through in CONDITIONS.items()]

answers = []
for model in (AppleSpeech(), WhisperTurbo(device="cpu")):
    for region, line, sound in clips:
        answers.append({"model": model.name, "version": model.version, "voice": region,
                        "line": line, "text": model.hear([sound])[0]})
        print(model.name, region, line, answers[-1]["text"], file=sys.stderr)
json.dump(answers, sys.stdout, ensure_ascii=False, indent=1)
