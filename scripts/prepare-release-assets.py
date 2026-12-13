import hashlib, pathlib, os, re, zipfile
root = pathlib.Path("preview-artifacts")
out = pathlib.Path("release-assets")
out.mkdir(exist_ok=True)
platforms = {"windows-latest": "windows", "macos-latest": "macos", "ubuntu-24.04": "linux"}
for runner, platform in platforms.items():
    folder = root / ("appanvil-unsigned-installer-" + runner)
    sums = (folder / "SHA256SUMS.txt").read_text().strip()
    match = re.fullmatch(r"([0-9a-f]{64})  ([^/\\\n]+)", sums)
    if not match:
        raise ValueError("Invalid checksum record")
    digest, name = match.groups()
    file = folder / name
    notice = (folder / "PREVIEW.txt").read_text()
    if "Unsigned development installer" not in notice or "Commit: " + os.environ["GITHUB_SHA"] not in notice:
        raise ValueError("Artifact provenance mismatch")
    if hashlib.sha256(file.read_bytes()).hexdigest() != digest:
        raise ValueError("Installer hash mismatch")
    arch = re.search(r"OS: [a-z0-9]+ / ([a-z0-9]+)", notice).group(1)
    with zipfile.ZipFile(out / f"AppAnvil-Desktop-{platform}-{arch}-UNSIGNED-preview.zip", "w", zipfile.ZIP_DEFLATED) as archive:
        for path in (file, folder / "SHA256SUMS.txt", folder / "PREVIEW.txt"):
            archive.write(path, path.name)
print("Verified all three preview installers.")
