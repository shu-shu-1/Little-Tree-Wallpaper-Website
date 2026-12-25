/* Download console: release channels from the app's update feed, route testing and selection.
   The route prefixes are the app's own update mirrors (backend/settings_manager.py, UPDATE_DOWNLOAD_MIRRORS). */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  if (!$('.dl-console')) return;

  const FEED = 'https://wallpaper.api.zsxiaoshu.cn/core/update';
  const RELEASES_PAGE = 'https://github.com/Little-Tree-Studio/Little-Tree-Wallpaper-Next/releases';
  const SNAPSHOT_DATE = '2026-12-24';
  const DEFAULT_CHANNEL = 'beta';          // this site describes 2.0
  const LATENCY_SAMPLES = 3, LATENCY_TIMEOUT = 5000, COLD_TIMEOUT = 10000;
  const PROBE_BYTES = 262144, SPEED_BUDGET = 6000;
  const MIN_MIRROR_SPEED = 128 * 1024;     // a slower mirror is never selected automatically
  const RETEST_MS = 5 * 60 * 1000, STALE_MS = 60 * 1000, FEED_TIMEOUT = 8000;
  const CN_ZONES = /^Asia\/(Shanghai|Chongqing|Harbin|Urumqi|Kashgar)$/;
  const CACHE_KEY = 'ltw-dl-feed', CACHE_MS = 5 * 60 * 1000;

  /* shown until the feed answers, and whenever it cannot be reached */
  const SNAPSHOT = [
    { id: 'stable', version: '1.0.2026', date: '2026-01-01', size: 64354471, sha256: '371f9c874ab5d6e54206cf703ca789821c169b643e9c190483cee750d0e7c190',
      url: 'https://github.com/shu-shu-1/Little-Tree-Wallpaper-Next-Flet/releases/download/v1.0.2026/LittleTreLittleTreeWallpaper-next-1.0.2026-windows-x64.exe' },
    { id: 'beta', version: '2.0.0-beta2', date: '2026-08-22', size: 28517941, sha256: 'd892358fc91a744f9e485374815e6a60694c31ce3ca95b378b6e9315a4973eca',
      url: 'https://github.com/Little-Tree-Studio/Little-Tree-Wallpaper-Next/releases/download/v2.0.0-beta.2/LittleTreeWallpaper-win-x64-Setup-2.0.0-beta2.exe' },
  ];
  const NAMES = { stable: { en: 'Stable', zh: '正式版' }, beta: { en: 'Beta', zh: '测试版' } };

  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  const asked = new URLSearchParams(location.search).get('channel');
  const state = {
    lang: document.documentElement.lang.startsWith('zh') ? 'zh' : 'en',
    channels: SNAPSHOT, channel: asked || DEFAULT_CHANNEL, live: false,
    region: CN_ZONES.test(tz) ? 'cn' : 'intl', regionAuto: true,
    pinned: null, testing: false, phase: 'idle', done: 0, total: 0, lastTest: 0, testedUrl: '',
  };

  /* ── formatting ── */
  const locale = () => (state.lang === 'zh' ? 'zh-CN' : 'en');
  const zh = () => state.lang === 'zh';
  const fmtDate = d => (d ? new Intl.DateTimeFormat(locale(), { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${d}T00:00:00Z`)) : '');
  const fmtClock = ms => new Intl.DateTimeFormat(locale(), { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date(ms));
  const fmtSize = b => `${(b / 1e6).toFixed(1)} MB`;
  const fmtSpeed = s => (s >= 1e6 ? `${(s / 1e6).toFixed(1)} MB/s` : `${Math.max(1, Math.round(s / 1024))} KB/s`);
  const fmtMs = ms => `${Math.round(ms)} ms`;
  const fmtTime = s => {
    const n = Math.max(1, Math.round(s));
    if (n < 60) return zh() ? `${n} 秒` : `${n} s`;
    const m = Math.floor(n / 60), r = n % 60;
    if (zh()) return r ? `${m} 分 ${r} 秒` : `${m} 分钟`;
    return r ? `${m} min ${r} s` : `${m} min`;
  };
  const fileName = url => decodeURIComponent(url.split('/').pop());
  const notesUrl = url => {
    const p = url.split('/'), i = p.indexOf('download');
    return i > 0 ? `${p.slice(0, i).join('/')}/tag/${p[i + 1]}` : RELEASES_PAGE;
  };
  const released = c => (c.date ? (zh() ? `${c.version}，发布于 ${fmtDate(c.date)}。` : `Version ${c.version}, released ${fmtDate(c.date)}.`) : c.version);

  const T = {
    en: {
      statusIdle: 'Route testing needs JavaScript. The button above downloads from GitHub.',
      statusLatency: 'Measuring latency…',
      statusSpeed: (d, n) => `Measuring speed… ${d}/${n}`,
      statusAuto: time => `Fastest route selected automatically · tested at ${time}`,
      statusPinned: host => `${host} selected manually`,
      statusNone: 'No route could be reached. Try another network, or open the release page.',
      statusSlow: 'Every reachable route is slow right now.',
      statusFallback: 'The mirrors are too slow right now, so GitHub is used.',
      testing: 'Testing…', down: 'Unavailable', speedUnknown: 'speed not measurable', stalled: 'no data in 6 s',
      via: host => `via ${host}`,
      viaEst: (host, time) => `via ${host} · about ${time}`,
      viaDown: 'This route could not be reached just now. Pick another one, or try it anyway.',
      about: time => `about ${time}`,
      regionAuto: zone => (zone ? `Detected from the time zone ${zone}` : 'Detected from the browser time zone'),
      regionManual: 'Set manually',
      srcLive: 'The release data is current.',
      srcSnapshot: date => `The update feed could not be reached; showing release data from ${date}.`,
      copy: 'Copy', copied: 'Copied',
      note: c => {
        const head = released(c);
        if (c.id === 'beta') return `${head} Features, settings and extension formats may change; not recommended for critical use.`;
        if (c.id === 'stable' && /^1\./.test(c.version)) return `${head} It is the previous 1.0 generation and does not include the 2.0 features described on this site.`;
        return head;
      },
    },
    zh: {
      statusIdle: '测速需要 JavaScript。上方按钮直接从 GitHub 下载。',
      statusLatency: '正在测延迟…',
      statusSpeed: (d, n) => `正在测速度… ${d}/${n}`,
      statusAuto: time => `已自动选择最快路线 · 测速于 ${time}`,
      statusPinned: host => `已手动选择 ${host}`,
      statusNone: '所有路线都连不上。请换个网络，或打开发布页。',
      statusSlow: '当前可达的路线都很慢。',
      statusFallback: '镜像当前太慢，已改用 GitHub。',
      testing: '测速中…', down: '不可用', speedUnknown: '无法测速', stalled: '6 秒内无数据',
      via: host => `经由 ${host}`,
      viaEst: (host, time) => `经由 ${host} · 约 ${time}`,
      viaDown: '这条路线刚才连不上。可以换一条，也可以直接尝试。',
      about: time => `约 ${time}`,
      regionAuto: zone => (zone ? `根据时区 ${zone} 识别` : '根据浏览器时区识别'),
      regionManual: '已手动设置',
      srcLive: '发布信息为最新。',
      srcSnapshot: date => `未能连接更新源，显示的是 ${date} 的发布信息。`,
      copy: '复制', copied: '已复制',
      note: c => {
        const head = released(c);
        if (c.id === 'beta') return `${head}功能、设置和扩展格式可能随时变化，不建议用于关键环境。`;
        if (c.id === 'stable' && /^1\./.test(c.version)) return `${head}这是上一代 1.0 版本，不包含本站介绍的 2.0 功能。`;
        return head;
      },
    },
  };

  /* ── routes ── */
  const routes = $$('.route').map(el => ({
    el, id: el.dataset.id, prefix: el.dataset.prefix || '', host: el.dataset.host,
    input: $('input', el), lat: $('.route-lat', el), sub: $('.route-sub', el), bar: $('.route-bar i', el),
    latency: null, speed: null, phase: 'idle',
  }));
  const current = () => state.channels.find(c => c.id === state.channel) || state.channels[0];
  /* null: no speed figure; Infinity: the mirror sent nothing within the budget */
  const estimate = r => (r.latency == null || r.speed == null ? null : r.speed ? r.latency / 1000 + current().size / r.speed : Infinity);
  const isFast = r => r.speed != null && r.speed >= MIN_MIRROR_SPEED;
  const isSlow = r => r.speed != null && !isFast(r);
  const byEstimate = (a, b) => estimate(a) - estimate(b);

  function autoPick() {
    const up = routes.filter(r => r.latency != null);
    const github = up.find(r => r.id === 'github');
    const mirrors = up.filter(r => r.id !== 'github');
    const fast = mirrors.filter(isFast).sort(byEstimate);
    const unknown = mirrors.filter(r => r.speed == null).sort((a, b) => a.latency - b.latency);
    const slow = mirrors.filter(r => r.speed != null && !isFast(r)).sort(byEstimate);
    const order = state.region === 'cn' ? [...fast, github, ...unknown, ...slow] : [github, ...fast, ...unknown, ...slow];
    return order.find(Boolean) || routes[0];
  }
  const pick = () => routes.find(r => r.id === state.pinned) || autoPick();

  /* ── measuring ── */
  /* A refused connection means the route is down; a timeout can still be a cold start, so it only drops that sample. */
  async function measureLatency(url) {
    const samples = [];
    for (let i = 0; i < LATENCY_SAMPLES; i++) {
      const ac = new AbortController(), timer = setTimeout(() => ac.abort(), i ? LATENCY_TIMEOUT : COLD_TIMEOUT);
      const t0 = performance.now();
      try { await fetch(url, { method: 'HEAD', mode: 'no-cors', cache: 'no-store', signal: ac.signal }); samples.push(performance.now() - t0); }
      catch { if (!ac.signal.aborted) return null; }
      finally { clearTimeout(timer); }
    }
    return samples.length ? samples.sort((a, b) => a - b)[samples.length >> 1] : null;
  }

  /* Mirrors allow cross-origin reads, so the probe body can be counted; GitHub does not. */
  async function measureSpeed(url) {
    const ac = new AbortController(), timer = setTimeout(() => ac.abort(), SPEED_BUDGET);
    let bytes = 0, first = null, stalled = false;
    try {
      const res = await fetch(url, { mode: 'cors', cache: 'no-store', headers: { Range: `bytes=0-${PROBE_BYTES - 1}` }, signal: ac.signal });
      if (!res.body) return null;
      const reader = res.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (first === null) first = performance.now();
        bytes += value.length;
        if (bytes >= PROBE_BYTES) { reader.cancel(); break; }
      }
    } catch { stalled = ac.signal.aborted; }      // budget spent, or the mirror refused
    finally { clearTimeout(timer); }
    if (!bytes) return stalled ? 0 : null;        // 0: reachable but silent; null: no readable response
    return bytes / ((performance.now() - first) / 1000);
  }

  let queued = false;
  async function test() {
    if (state.testing) { queued = true; return; }
    const url = current().url;
    state.testing = true; state.phase = 'latency'; state.done = 0; state.total = routes.filter(r => r.id !== 'github').length; state.testedUrl = url;
    for (const r of routes) { r.latency = null; r.speed = null; r.phase = 'latency'; }
    render();
    let queue = Promise.resolve();      // one speed probe at a time, so they do not compete for bandwidth
    await Promise.all(routes.map(async r => {
      r.latency = await measureLatency(r.prefix + url);
      r.phase = r.latency == null ? 'down' : 'done';
      render();
      if (r.id === 'github' || r.latency == null) return;
      queue = queue.then(async () => {
        state.phase = 'speed'; r.phase = 'speed'; render();
        r.speed = await measureSpeed(r.prefix + url);
        r.phase = 'done'; state.done++; render();
      });
      await queue;
    }));
    state.testing = false; state.phase = 'done'; state.lastTest = Date.now();
    if (queued) { queued = false; test(); } else render();
  }

  /* ── rendering ── */
  function buildChannels() {
    const box = $('.chan');
    box.textContent = '';
    for (const c of state.channels) {
      const label = document.createElement('label'), input = document.createElement('input');
      const name = document.createElement('span'), ver = document.createElement('span');
      label.className = 'chan-opt';
      input.type = 'radio'; input.name = 'dl-channel'; input.value = c.id; input.className = 'sr-only';
      name.className = 'chan-name'; name.textContent = (NAMES[c.id] && NAMES[c.id][state.lang]) || c.name || c.id;
      ver.className = 'chan-ver'; ver.textContent = c.version;
      label.append(input, name, ver);
      box.append(label);
    }
  }

  function render() {
    const t = T[state.lang], ch = current(), route = pick(), est = estimate(route);
    for (const input of $$('.chan input')) {
      const c = state.channels.find(x => x.id === input.value);
      input.checked = input.value === ch.id;
      input.nextElementSibling.textContent = (NAMES[c.id] && NAMES[c.id][state.lang]) || c.name || c.id;
      input.nextElementSibling.nextElementSibling.textContent = c.version;
    }
    $('#dl-chan-note').textContent = t.note(ch);

    $('#dl-go').href = route.prefix + ch.url;
    $('#dl-go-meta').textContent = `${fileName(ch.url)} · ${fmtSize(ch.size)}`;
    $('#dl-via').textContent = route.phase === 'down' ? t.viaDown : est != null ? t.viaEst(route.host, fmtTime(est)) : t.via(route.host);

    const best = state.pinned ? null : autoPick();
    const top = Math.max(1, ...routes.map(r => r.speed || 0));
    for (const r of routes) {
      const done = r.phase === 'done', mirror = r.id !== 'github';
      r.input.checked = r === route;
      r.el.classList.toggle('is-down', r.phase === 'down');
      r.el.classList.toggle('is-slow', done && mirror && isSlow(r));
      r.el.classList.toggle('is-best', r === best && done && !state.testing && (r.id === 'github' || r.speed != null));
      if (r.phase === 'idle') { r.lat.textContent = '—'; r.sub.textContent = ''; }
      else if (r.phase === 'down') { r.lat.textContent = t.down; r.sub.textContent = ''; }
      else if (!done) { r.lat.textContent = r.latency == null ? t.testing : fmtMs(r.latency); r.sub.textContent = r.phase === 'speed' ? t.testing : ''; }
      else { r.lat.textContent = fmtMs(r.latency); r.sub.textContent = !mirror || r.speed == null ? t.speedUnknown : r.speed ? `${fmtSpeed(r.speed)} · ${t.about(fmtTime(estimate(r)))}` : t.stalled; }
      r.bar.style.width = r.speed ? `${Math.max(2, (r.speed / top) * 100)}%` : '0';
    }

    let status;
    if (state.testing) status = state.phase === 'speed' ? t.statusSpeed(state.done, state.total) : t.statusLatency;
    else if (state.phase === 'idle') status = t.statusIdle;
    else if (!routes.some(r => r.latency != null)) status = t.statusNone;
    else if (state.pinned) status = t.statusPinned(route.host);
    else if (route.id !== 'github' && isSlow(route)) status = t.statusSlow;
    else if (route.id === 'github' && state.region === 'cn' && routes.some(r => r.id !== 'github' && isSlow(r))) status = t.statusFallback;
    else status = t.statusAuto(fmtClock(state.lastTest));
    $('#dl-status').textContent = status;
    $('#dl-auto').hidden = !state.pinned;
    $('#dl-retest').disabled = state.testing;

    for (const input of $$('.seg input')) input.checked = input.value === state.region;
    $('#dl-region-hint').textContent = state.regionAuto ? t.regionAuto(tz) : t.regionManual;

    $('#v-ver').textContent = ch.date ? `${ch.version} · ${fmtDate(ch.date)}` : ch.version;
    $('#v-file').textContent = fileName(ch.url);
    $('#v-size').textContent = fmtSize(ch.size);
    $('#v-sha').textContent = ch.sha256 || '—';
    const notes = $('#v-notes');
    notes.href = notesUrl(ch.url);
    notes.textContent = decodeURIComponent(notesUrl(ch.url).split('/').pop());
    $('#v-cmd').textContent = `Get-FileHash ".\\${fileName(ch.url)}" -Algorithm SHA256`;
    $('#v-src').textContent = state.live ? t.srcLive : t.srcSnapshot(fmtDate(SNAPSHOT_DATE));
  }

  /* ── update feed ── */
  async function getJSON(url) {
    const ac = new AbortController(), timer = setTimeout(() => ac.abort(), FEED_TIMEOUT);
    try {
      const res = await fetch(url, { signal: ac.signal });
      if (!res.ok) throw new Error(String(res.status));
      return await res.json();
    } finally { clearTimeout(timer); }
  }
  const validUrl = u => typeof u === 'string' && u.startsWith('https://github.com/') && u.includes('/releases/download/');
  const toChannel = (id, name, m) => {
    const p = m && m.platforms && m.platforms.windows && m.platforms.windows.x64;
    if (!p) return null;
    return { id, name, version: String(m.version || ''), date: String(m.release_date || '').slice(0, 10), size: Number(p.size_bytes) || 0, sha256: String(p.sha256 || '').toLowerCase(), url: String(p.download_url || '') };
  };
  function readCache() {
    try {
      const c = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      return c && Date.now() - c.t < CACHE_MS && Array.isArray(c.channels) && c.channels.length && c.channels.every(x => x && validUrl(x.url)) ? c.channels : null;
    } catch { return null; }
  }

  async function loadFeed() {
    let channels = readCache();
    if (!channels) {
      try {
        const list = await getJSON(`${FEED}/channel.json`);
        const items = (Array.isArray(list) ? list : [])
          .filter(c => c && /^[a-zA-Z0-9_-]+$/.test(String(c.id)))
          .sort((a, b) => (a.order || 0) - (b.order || 0));
        const loaded = await Promise.all(items.map(c => getJSON(`${FEED}/${c.id}/update.json`).then(m => toChannel(String(c.id), String(c.name || c.id), m)).catch(() => null)));
        channels = loaded.filter(c => c && validUrl(c.url));
        if (!channels.length) throw new Error('empty');
        try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), channels })); } catch { /* storage unavailable */ }
      } catch { return; }      // keep the snapshot
    }
    state.channels = channels; state.live = true;
    if (!channels.some(c => c.id === state.channel)) state.channel = channels.some(c => c.id === DEFAULT_CHANNEL) ? DEFAULT_CHANNEL : channels[0].id;
    buildChannels();
    render();
    if (state.testedUrl && state.testedUrl !== current().url) test();
  }

  /* ── events ── */
  $('.chan').addEventListener('change', e => {
    if (e.target.name !== 'dl-channel' || e.target.value === state.channel) return;
    state.channel = e.target.value;
    render();
    test();
  });
  /* A click also pins the route that is already selected automatically, which fires no change event. */
  const pin = id => { if (id && state.pinned !== id) { state.pinned = id; render(); } };
  $('#route-list').addEventListener('click', e => { const row = e.target.closest('.route'); if (row) pin(row.dataset.id); });
  $('#route-list').addEventListener('change', e => { if (e.target.name === 'dl-route') pin(e.target.value); });
  $('.seg').addEventListener('change', e => {
    if (e.target.name !== 'dl-region') return;
    state.region = e.target.value; state.regionAuto = false;
    render();
  });
  $('#dl-auto').addEventListener('click', () => { state.pinned = null; render(); });
  $('#dl-retest').addEventListener('click', () => { test(); });
  window.addEventListener('ltw:lang', e => { state.lang = e.detail === 'zh' ? 'zh' : 'en'; render(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - state.lastTest > STALE_MS) test(); });
  setInterval(() => { if (!document.hidden) test(); }, RETEST_MS);

  $('#v-copy').addEventListener('click', async () => {
    const btn = $('#v-copy'), value = $('#v-sha').textContent;
    try { await navigator.clipboard.writeText(value); }
    catch {
      const ta = document.createElement('textarea');
      ta.value = value; ta.setAttribute('readonly', ''); ta.className = 'sr-only';
      document.body.append(ta); ta.select();
      try { document.execCommand('copy'); } catch { /* clipboard unavailable */ }
      ta.remove();
    }
    btn.textContent = T[state.lang].copied;
    setTimeout(() => { btn.textContent = T[state.lang].copy; }, 1600);
  });

  const sections = $$('.dl-sec'), sideLinks = $$('.dl-side a');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) for (const a of sideLinks) a.setAttribute('aria-current', String(a.getAttribute('href') === `#${e.target.id}`));
    }, { rootMargin: '-25% 0px -65% 0px' });
    for (const s of sections) io.observe(s);
  }

  buildChannels();
  render();
  test();
  loadFeed();
})();
