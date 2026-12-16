# Freelify Web

Official marketing site and **Spotify Versions Archive** (`/versions`) for [Freelify](https://github.com/Athulpk2005/Freelify).

## Features
- **Marketing & Interactive Command Builder** (`index.html`): Toggle Freelify PowerShell flags (`-new_theme`, `-podcasts_off`, `-adsections_off`, `-block_update_on`, `-lyrics_stat`, `-v`, etc.) and copy a ready-to-run command.
- **Spotify Versions Archive** (`versions.html` / `/versions`): Search and filter official Windows (`x64`, `x86`, `arm64`) Spotify installers from `data/versions.json` and the live `LoaderSpot/table` feed.

## Adding New Spotify Versions
Run the helper script locally or trigger the **Add Spotify Version** GitHub Action:

```bash
python scripts/add_version.py --url "https://upgrade.scdn.co/upgrade/client/win32-x86_64/spotify_installer-1.3.14.xxx-x64.exe"
```

Validate the manifest anytime:

```bash
python scripts/add_version.py --validate
```

## Deployment
Zero-build static site—deploy directly on **Vercel** or **Cloudflare Pages** (root directory `/`). Clean `/versions` routing is pre-configured in `vercel.json` and `_redirects`.
