"""Records every scheme card as an MP3 with ElevenLabs. Run again only when data.js changes.
Your API key is asked for when you run it and is never written to a file."""
import getpass, hashlib, json, pathlib, urllib.error, urllib.request

here = pathlib.Path(__file__).parent
raw = (here / "data.js").read_text(encoding="utf-8")
data = json.loads(raw[raw.index("{"):raw.rindex("}") + 1])
out = here / "audio"
out.mkdir(exist_ok=True)
done_file = out / "done.json"
done = json.loads(done_file.read_text()) if done_file.exists() else {}

key = getpass.getpass("ElevenLabs API key (nothing shows as you paste): ").strip()
voice = input("Voice ID: ").strip()

for s in data["schemes"]:
    papers = ", ".join(data["papers"][d]["n"] for d in s["docs"])
    note = "" if s["official"] else " These are the usual papers. Please confirm at the office."
    text = f'{s["n"]}. {s["get"]} Check first: {s["check"]} Papers: {papers}.{note} Where to apply: {s["apply"]}'
    text = text.replace("₹", "rupees ")
    mark = hashlib.sha256((voice + text).encode()).hexdigest()
    target = out / f'{s["id"]}.mp3'
    if done.get(s["id"]) == mark and target.exists():
        continue  # unchanged, so don't spend credits again
    request = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_128",
        data=json.dumps({"text": text, "model_id": "eleven_multilingual_v2"}).encode(),
        headers={"xi-api-key": key, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(request, timeout=120) as reply:
            target.write_bytes(reply.read())
    except urllib.error.HTTPError as error:
        raise SystemExit(f"ElevenLabs said no ({error.code}): {error.read().decode()[:300]}")
    done[s["id"]] = mark
    done_file.write_text(json.dumps(done, indent=1))
    print("recorded", s["id"], len(text), "characters")
print("Finished. Upload the audio folder along with the site.")
