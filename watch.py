"""Looks at every official page Kaagaz relies on and reports the ones that changed.
It never edits the rules. A person reads the change and decides."""
import datetime, hashlib, json, pathlib, re, urllib.request
 
here = pathlib.Path(__file__).parent
 
def fetch(url):
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Kaagaz source watcher)"})
    with urllib.request.urlopen(request, timeout=40) as reply:
        return reply.read()
 
def fingerprint(body):
    if body[:4] != b"%PDF":  # for web pages compare the words only, not scripts or styling
        text = body.decode("utf-8", "ignore")
        text = re.sub(r"(?is)<(script|style|noscript)\b.*?</\1>|<[^>]+>", " ", text)
        text = re.sub(r"(?i)(visitor|hits?|last updated)\D{0,30}[\d,/:. -]+", " ", text)
        body = " ".join(text.split()).encode()
    return hashlib.sha256(body).hexdigest()
 
def main():
    raw = (here / "data.js").read_text(encoding="utf-8")
    data = json.loads(raw[raw.index("{"):raw.rindex("}") + 1])
    pages = {}
    for s in data["schemes"]:
        for url in s["src"]:
            pages.setdefault(url, []).append(s["n"])
    stuck = (here / "turned.js").read_text(encoding="utf-8")
    for item in json.loads(stuck[stuck.index("["):stuck.rindex("]") + 1]):
        for _, url in item["src"]:
            pages.setdefault(url, []).append(item["say"])
    state_file = here / "watch_state.json"
    state = json.loads(state_file.read_text()) if state_file.exists() else {}
    changed, failed = [], []
    for url, names in pages.items():
        try:
            mark = fingerprint(fetch(url))
        except Exception as error:
            failed.append(f"- {', '.join(names)}: {url} ({type(error).__name__})")
            continue
        if url in state and state[url] != mark:
            changed.append(f"- [ ] {', '.join(names)}: {url}")
        state[url] = mark
    state_file.write_text(json.dumps(state, indent=1))
    report = here / "report.md"
    report.unlink(missing_ok=True)
    if changed or failed:
        parts = [f"Checked {datetime.date.today()}."]
        if changed:
            parts += ["\n## Changed, please read", *changed]
        if failed:
            parts += ["\n## Could not be opened, check by hand", *failed]
        parts.append("\nAlso search pib.gov.in for new notifications on these schemes.")
        report.write_text("\n".join(parts), encoding="utf-8")
    print(len(pages), "pages,", len(changed), "changed,", len(failed), "failed")
 
if __name__ == "__main__":
    main()
 