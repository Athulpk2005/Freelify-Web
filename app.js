const RAW_RUN_URL = 'https://raw.githubusercontent.com/Athulpk2005/Freelify/refs/heads/main/run.ps1';
const MIRROR_RUN_URL = 'https://cdn.jsdelivr.net/gh/Athulpk2005/Freelify@main/run.ps1';
const LIVE_VERSIONS_URL = 'https://raw.githubusercontent.com/LoaderSpot/table/main/table/versions.json';
const LOCAL_VERSIONS_URL = 'data/versions.json';

function copyText(text, btn) {
  if (!navigator.clipboard) return;
  navigator.clipboard.writeText(text).then(() => {
    const original = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => {
      btn.textContent = original;
    }, 1500);
  });
}

// Copy buttons
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.copyTarget);
    if (target) copyText(target.textContent.trim(), btn);
  });
});

// Interactive Command Builder
const builderCmd = document.getElementById('builder-cmd');
if (builderCmd) {
  const checks = Array.from(document.querySelectorAll('.flag-check'));
  const lyricsSelect = document.getElementById('lyrics-select');
  const versionInput = document.getElementById('version-input');

  const renderCommand = () => {
    const flags = checks.filter((c) => c.checked).map((c) => c.value);
    const useMirror = flags.includes('-m');
    const url = useMirror ? MIRROR_RUN_URL : RAW_RUN_URL;

    if (lyricsSelect?.value) {
      flags.push(`-lyrics_stat ${lyricsSelect.value}`);
    }
    const ver = versionInput?.value.trim();
    if (ver) {
      flags.push(`-v ${ver}`);
    }

    const argStr = flags.length ? ` ${flags.join(' ')}` : '';
    builderCmd.textContent = `iex "& { $(iwr -useb '${url}') }${argStr}"`;
  };

  checks.forEach((c) => c.addEventListener('change', renderCommand));
  lyricsSelect?.addEventListener('change', renderCommand);
  versionInput?.addEventListener('input', renderCommand);
  renderCommand();
}

// Spotify Versions Archive (/versions)
const versionsTbody = document.getElementById('versions-tbody');
if (versionsTbody) {
  const searchInput = document.getElementById('version-search');
  const statusEl = document.getElementById('versions-status');
  const liveToggle = document.getElementById('live-feed-toggle');
  const pills = Array.from(document.querySelectorAll('.pill'));

  let activeArch = 'all';
  let allRows = [];

  function formatMb(bytes) {
    if (!bytes || Number.isNaN(Number(bytes))) return '—';
    return `${(Number(bytes) / (1024 * 1024)).toFixed(1)} MB`;
  }

  function flattenManifest(manifest) {
    const rows = [];
    for (const [ver, info] of Object.entries(manifest || {})) {
      if (!info || !info.win) continue;
      for (const arch of ['x64', 'x86', 'arm64']) {
        const asset = info.win[arch];
        if (!asset || !asset.url) continue;
        rows.push({
          version: ver,
          fullversion: info.fullversion || ver,
          arch,
          size: asset.size || 0,
          url: asset.url
        });
      }
    }
    return rows;
  }

  function renderTable() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const filtered = allRows.filter((row) => {
      const archMatch = activeArch === 'all' || row.arch === activeArch;
      const textMatch =
        !query ||
        row.version.toLowerCase().includes(query) ||
        row.fullversion.toLowerCase().includes(query);
      return archMatch && textMatch;
    });

    const visible = filtered.slice(0, 150);
    statusEl.textContent = `Showing ${visible.length} of ${filtered.length} matching builds`;

    if (visible.length === 0) {
      versionsTbody.innerHTML = '<tr><td colspan="5" style="color:var(--muted);">No matching Spotify versions found.</td></tr>';
      return;
    }

    versionsTbody.innerHTML = visible
      .map(
        (row) => `
      <tr>
        <td><strong>${row.version}</strong></td>
        <td><code>${row.fullversion}</code></td>
        <td><span class="arch-tag">Windows ${row.arch}</span></td>
        <td>${formatMb(row.size)}</td>
        <td>
          <div class="row-actions">
            <a href="${row.url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Download</a>
            <button type="button" class="btn btn-secondary btn-sm copy-ver-btn" data-ver="${row.fullversion}">Copy -v</button>
          </div>
        </td>
      </tr>`
      )
      .join('');

    versionsTbody.querySelectorAll('.copy-ver-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cmd = `iex "& { $(iwr -useb '${RAW_RUN_URL}') } -new_theme -v ${btn.dataset.ver}"`;
        copyText(cmd, btn);
      });
    });
  }

  async function loadVersions() {
    statusEl.textContent = 'Loading Spotify versions...';
    let merged = {};

    try {
      const localRes = await fetch(LOCAL_VERSIONS_URL);
      if (localRes.ok) {
        merged = { ...(await localRes.json()) };
      }
    } catch {
      // ignore local manifest errors
    }

    if (liveToggle?.checked) {
      try {
        const liveRes = await fetch(LIVE_VERSIONS_URL);
        if (liveRes.ok) {
          const liveData = await liveRes.json();
          merged = { ...liveData, ...merged };
        }
      } catch {
        // fallback to local manifest only
      }
    }

    allRows = flattenManifest(merged);
    renderTable();
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      activeArch = pill.dataset.arch;
      renderTable();
    });
  });

  searchInput?.addEventListener('input', renderTable);
  liveToggle?.addEventListener('change', loadVersions);
  loadVersions();
}
