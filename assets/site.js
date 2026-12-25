(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ── language: ?lang= → saved choice → navigator.language ── */
  const I18N = {
    en: {
      'home.title': 'Little Tree Wallpaper — Open source wallpaper manager for Windows',
      'home.desc': 'Open source wallpaper manager for Windows 10/11: browse, search, organize favorites, create, run a dynamic desktop and automate changes. No account required.',
      'home.h1': 'Browse in your terms',
      'home.w.browse': 'Browse', 'home.w.automate': 'Automate', 'home.w.explore': 'Explore', 'home.w.generate': 'Generate',
      'home.line2': 'in your terms',
      'home.btn.download': 'Download for Windows', 'home.btn.docs': 'Read the docs',
      'home.caption': 'Little Tree Wallpaper is an open source wallpaper manager for Windows. <br>Find wallpapers, change them, make your own, bring the desktop to life.',
      'home.tagline': 'A little tree, <br>grown in the open',
      'home.stat.sources': 'Built-in wallpaper sources', 'home.stat.accounts': 'Accounts required', 'home.stat.license': 'Open source license',
      'home.s5.eyebrow': 'Features', 'home.s5.title': 'Four ways to make the desktop yours',
      'home.s5.lead': 'From finding wallpapers to bringing the desktop to life — use each on its own, or combine them.',
      'home.t1.p': 'Six built-in sources plus your own custom ones, with favorites, tags and history keeping everything organized.',
      'home.t1.a': 'See the sources',
      'home.t2.p': 'Switch wallpapers on launch, on an interval or at a daily time with simple, block-based or node-graph automation, and turn videos into a dynamic desktop with widgets.',
      'home.t2.a': 'See the automation',
      'home.t3.p': 'Search images from several providers, or extract usable images directly from web pages.',
      'home.t3.a': 'See search & sniffing',
      'home.t4.p': 'Generate images with the built-in AI service, a range of model providers or any OpenAI-compatible endpoint, or compose your own on a multi-layer canvas.',
      'home.t4.a': 'See creation & AI',
      'home.s6.eyebrow': 'Why Little Tree Wallpaper', 'home.s6.title': 'Local, no account, open source',
      'home.s6.a': 'About the project',
      'home.band.title': 'Ready when you are',

      'home.live.eyebrow': 'Dynamic desktop', 'home.live.title': 'Turn your desktop into a live scene',
      'home.live.lead': 'Use a local video, a folder of images or your favorites as the scene, and put clock, date and sticky-note widgets on top of it.',
      'home.live.alt': 'The widget layout editor with a clock, a date and a sticky note on a video scene',
      'home.live.cap': 'Widget layout editor',
      'home.live.p1': 'Scenes from local videos, images, folders or favorites',
      'home.live.p2': 'Clock, date and sticky-note widgets; plugins can add more',
      'home.live.p3': 'Windows 10/11 with a working Explorer desktop',
      'home.live.fine': 'Experimental: it relies on undocumented Explorer desktop behavior, so Windows updates can affect it.',
      'home.live.finelink': 'Read the notes',
      'home.more.eyebrow': 'Also included', 'home.more.title': 'Make it, generate it, automate it',
      'home.more.c1.t': 'Visual automation', 'home.more.c1.p': 'Launch, interval or daily time; simple, block-based or node-graph modes.',
      'home.more.c2.t': 'AI image generation', 'home.more.c2.p': 'The built-in AI service, several model providers, or any OpenAI-compatible endpoint.',
      'home.more.c3.t': 'Wallpaper creation', 'home.more.c3.p': 'Text, images, shapes, gradients and filters on a multi-layer canvas; save .ltwp projects or export PNG and JPEG.',
      'home.more.link': 'See all features',

      'brand': 'Little Tree Wallpaper',
      'nav.label': 'Main', 'nav.product': 'Product', 'nav.dev': 'Developers', 'nav.docs': 'Docs', 'nav.about': 'About', 'nav.menu': 'Menu',
      'm.features': 'Features', 'm.download': 'Download', 'm.releases': 'Releases', 'm.source': 'Source code', 'm.issues': 'Issue tracker',
      'm.dev': 'Overview', 'm.plugin': 'Plugin development', 'm.theme': 'Theme system', 'm.sources': 'Wallpaper sources',
      'm.docs': 'Docs hub', 'm.guide': 'User guide', 'm.home': 'Documentation', 'm.legacy': 'Older versions',
      'lang.label': 'Language',
      'cta': 'Download',
      'hint': '↓ Scroll to learn more',
      'btn.download': 'Download for Windows', 'btn.docs': 'Read the docs', 'btn.source': 'Source code',
      'btn.issues': 'Issue tracker', 'btn.user': 'User guide', 'btn.devdocs': 'Developer docs', 'btn.store': 'Resource store',
      'foot.tagline': 'Open source desktop wallpaper manager for Windows 10/11.',
      'foot.license': '© 2026 Little Tree Studio. Licensed under AGPL-3.0.',
      'foot.beta': 'Version 2.0 is in beta and not recommended for critical production use.',

      'legacy.title': 'Older versions — Little Tree Wallpaper',
      'legacy.desc': 'Downloads and release notes for previous Little Tree Wallpaper versions: Next 1.0.2026, 6.0 and 5.1.',
      'legacy.eyebrow': 'Archive', 'legacy.h1': 'Older versions',
      'legacy.lead': 'Previous generations of Little Tree Wallpaper, kept here for existing users. They are no longer updated; the current release is on the download page.',
      'legacy.l1.gen': 'Next · previous generation', 'legacy.l1.name': 'Little Tree Wallpaper Next 1.0',
      'legacy.l1.desc': 'The previous generation, built on Flet with a Material Design 3 interface, local AI tagging and a plugin API. It does not include the 2.0 features.',
      'legacy.l1.hint': 'SHA-256 and speed-tested routes: download page, Stable channel',
      'legacy.l2.gen': 'Earlier release · test build rc.2', 'legacy.l2.name': 'Little Tree Wallpaper 6.0',
      'legacy.l2.desc': 'The last test build of the earlier line: a script engine, dynamic wallpapers and more wallpaper sources. It is a portable archive, so extract it and run the program inside.',
      'legacy.l2.issues': 'Known issues',
      'legacy.l2.i1': 'Clicking details in the quick panel does nothing.',
      'legacy.l2.i2': 'Switching pages quickly right after opening Settings → Update shows the update check result on another settings page.',
      'legacy.l3.gen': 'Earlier release · stable', 'legacy.l3.name': 'Little Tree Wallpaper 5.1',
      'legacy.l3.desc': 'The last stable release of the earlier line: multiple wallpaper sources, favorites and automatic switching. The feature set is basic.',
      'legacy.meta.date': 'Released', 'legacy.meta.platform': 'Platform', 'legacy.meta.size': 'Size',
      'legacy.btn.github': 'GitHub', 'legacy.btn.mirror': 'Mirror', 'legacy.btn.notes': 'Release notes', 'legacy.btn.source': 'Source', 'legacy.btn.current': 'Current version',
      'legacy.notes.title': 'Before you download',
      'legacy.n1.t': 'No longer updated', 'legacy.n1.p': 'These versions no longer receive features or fixes.',
      'legacy.n2.t': 'Windows only', 'legacy.n2.p': 'All three builds are for Windows 10/11 x64. Other platforms require running from source.',
      'legacy.n3.t': 'Running from source', 'legacy.n3.p': 'Self-built versions may be unstable and are not covered by support.',
      'legacy.n4.p': 'Downloading means you agree to these terms.',
      'legacy.n5.t': 'Mirrors', 'legacy.n5.p': 'The mirror links pass through gh-proxy.org, a third-party service, and serve the same files as GitHub.',
      'legacy.n6.t': 'Earlier releases', 'legacy.n6.p': 'The earlier line has more test builds on GitHub.',
      'legacy.current': 'Looking for the current release?',

      'f.title': 'Features — Little Tree Wallpaper',
      'f.desc': 'The open source wallpaper manager for Windows: wallpaper sources, search, favorites, a multi-layer editor, AI image generation, dynamic desktops and automation.',
      'f.h1a': 'All your walls', 'f.h1b': 'in one place',
      'f.lead': 'From finding wallpapers to making them and automating your desktop: everything wallpaper-related lives in one local app, with no account required.',
      'f.s1.eyebrow': 'Find & keep', 'f.s1.title': 'Browse, search, organize',
      'f.s1.lead': 'Six built-in sources and your own custom ones, search across the web, and a favorites system that keeps everything organized.',
      'f.c1.t': 'Multiple wallpaper sources', 'f.c1.p': 'Browse six built-in sources — daily wallpapers, photography and illustration — plus custom sources you add yourself.',
      'f.c2.t': 'Image search & sniffing', 'f.c2.p': 'Search images from several providers, or extract usable images directly from web pages.',
      'f.c3.t': 'Favorites & organization', 'f.c3.p': 'Manage wallpapers with favorite folders, tags and history. Import and export favorite packs, and localize remote resources.',
      'f.s2.eyebrow': 'Make & run', 'f.s2.title': 'Create, generate, animate, automate',
      'f.s2.lead': 'A multi-layer canvas for your own compositions, AI image generation with the provider of your choice, a dynamic desktop and visual automation.',
      'f.c4.t': 'Wallpaper creation', 'f.c4.p': 'Compose text, images, shapes, gradients and filters on a multi-layer canvas. Save .ltwp projects or export PNG and JPEG.',
      'f.c5.t': 'AI image generation', 'f.c5.p': 'Generate images with the built-in AI service, a range of model providers or any OpenAI-compatible image endpoint.',
      'f.c6.t': 'Dynamic desktop', 'f.c6.p': 'Create dynamic scenes from local videos, images, folders or favorites, with clock, date, sticky-note and other desktop widgets. Windows only.',
      'f.c7.t': 'Visual automation', 'f.c7.p': 'Switch wallpapers or run combined actions on app launch, on an interval or at a daily time, using simple, block-based or node-graph modes.',
      'f.s3.eyebrow': 'Shape & extend', 'f.s3.title': 'Restyle, install, extend',
      'f.s3.lead': 'Themes restyle the whole interface, the store delivers themes, sources and plugins, and plugins can extend almost anything — all from a local app.',
      'f.c8.t': 'Theme system', 'f.c8.p': 'Customize light and dark semantic colors, the app background, fonts and CSS. Import and export themes.',
      'f.c9.t': 'Resource store', 'f.c9.p': 'Browse and install themes, wallpaper sources and plugins from the built-in store, with official and custom store sources. Downloads are size-checked and SHA-256 verified.',
      'f.c10.t': 'Plugin system', 'f.c10.p': 'Extend pages, navigation, resource pages, theme variables and dynamic desktop widgets with Python plugins.',
      'f.c11.t': 'Runs locally', 'f.c11.p': 'The app runs on your machine: the interface is a desktop window, and the backend only listens on a local port protected by a per-launch token.',
      'f.s4.eyebrow': 'Before you start', 'f.s4.title': 'Know the limits before you start', 'f.s4.lead': 'Dynamic desktops, automation and extensions are powerful, and each comes with clear conditions.',
      'f.n1.t': 'Dynamic desktops are Windows-only', 'f.n1.p': 'The current implementation relies on undocumented Explorer desktop window behavior; Windows updates or Explorer state changes may affect compatibility.',
      'f.n2.t': 'Automation depends on the app process', 'f.n2.p': 'Scheduled tasks run only while Little Tree Wallpaper is running; the “app launch” trigger is not the same as OS autostart.',
      'f.n3.t': 'Import advanced automations carefully', 'f.n3.p': 'Advanced nodes can execute programs, read and write files, open URLs or trigger system power actions. Only import automations from trusted sources.',
      'f.n4.t': 'Plugins are not sandboxed', 'f.n4.p': 'Plugin Python code runs with the same current-user permissions as the app. There is no digital signing or publisher authentication today; only install trusted, auditable plugins.',
      'f.n5.t': 'Themes deserve the same trust', 'f.n5.p': 'Theme CSS applies to the entire interface, and remote media or fonts may issue network requests. Only import trusted themes.',
      'f.n6.t': 'Online content comes from third parties', 'f.n6.p': 'Content, APIs, rate limits and regional availability can change at any time. Respect each source site’s terms and confirm copyright before using or redistributing images.',
      'f.n7.t': 'Store content comes from third parties', 'f.n7.p': 'Themes, wallpaper sources and plugins in the store are provided by their authors. Verify trustworthiness before installing.',
      'f.n8.t': 'Wallpapers are for personal use', 'f.n8.p': 'Wallpaper content comes from third-party APIs. Downloads are limited to personal, non-commercial use; do not resell or redistribute them.',
      'f.band.title': 'Try it on your desktop', 'f.band.lead': 'Windows 10/11, free and open source, no account required.',

      'dl.title': 'Download — Little Tree Wallpaper',
      'dl.desc': 'Download Little Tree Wallpaper Next for Windows 10/11. Choose the stable or beta channel and the fastest download route.',
      'dl.h1': 'Download',
      'dl.lead': 'Windows 10/11, free and open source, no account. Pick a channel; this page tests every download route and selects the fastest one for your network.',
      'dl.chan.label': 'Release channel', 'dl.chan.stable': 'Stable', 'dl.chan.beta': 'Beta',
      'dl.go': 'Download for Windows', 'dl.all': 'All releases and changelogs',
      'dl.routes.title': 'Download routes', 'dl.routes.retest': 'Re-test', 'dl.routes.auto': 'Use automatic', 'dl.routes.best': 'Fastest', 'dl.routes.slow': 'Slow',
      'dl.tag.official': 'Official', 'dl.tag.cn': 'China mirror',
      'dl.region.label': 'Region', 'dl.region.cn': 'Mainland China', 'dl.region.intl': 'Elsewhere',
      'dl.method': 'How it is measured: three latency probes per route, plus a 256 KB test transfer for each mirror, about 1 MB in total. Nothing is stored. A browser cannot measure GitHub\'s speed, so GitHub is judged by latency and region.',
      'dl.nav.label': 'On this page', 'dl.nav.verify': 'Verify', 'dl.nav.platforms': 'Platforms', 'dl.nav.source': 'From source', 'dl.nav.updates': 'In-app updates',
      'dl.s1.eyebrow': 'Verify', 'dl.s1.title': 'Check the file after downloading',
      'dl.s1.lead': 'Mirrors are operated by third parties. Compare the SHA-256 of the file you downloaded with the value below, which comes from the same update feed the app uses.',
      'dl.spec.ver': 'Version', 'dl.spec.file': 'File', 'dl.spec.size': 'Size', 'dl.spec.sha': 'SHA-256', 'dl.spec.notes': 'Release notes', 'dl.copy': 'Copy',
      'dl.s1.fine': 'The file name and the hash follow the channel selected above. The command prints the hash of the file in the current folder.',
      'dl.s2.eyebrow': 'Platform support', 'dl.s2.title': 'What works where',
      'dl.s2.lead': 'Releases and testing currently focus on Windows. Linux offers adaptations for GNOME, KDE Plasma, XFCE, Cinnamon, MATE, Deepin, LXQt/LXDE, Hyprland, Sway and others, but real-world results depend on the desktop environment, display server and installed tools.',
      'dl.s2.note': 'Online wallpapers, search, web sniffing and AI image generation need a network connection; availability depends on the corresponding third-party services.',
      'dl.th1': 'Platform', 'dl.th2': 'Static wallpaper', 'dl.th3': 'Core management', 'dl.th4': 'Dynamic desktop', 'dl.th5': 'Notes',
      'dl.r1c1': 'Windows 10/11', 'dl.r1c2': 'Supported', 'dl.r1c3': 'Supported', 'dl.r1c4': 'Experimental', 'dl.r1c5': 'Most complete; the dynamic desktop relies on Explorer WorkerW',
      'dl.r2c1': 'macOS', 'dl.r2c2': 'Code support', 'dl.r2c3': 'In principle', 'dl.r2c4': 'Not supported', 'dl.r2c5': 'Verify AppKit integration and system permissions yourself when running from source or packaging',
      'dl.r3c1': 'Linux', 'dl.r3c2': 'Partial', 'dl.r3c3': 'In principle', 'dl.r3c4': 'Not supported', 'dl.r3c5': 'Static wallpaper depends on the desktop environment and tools such as gsettings and feh',
      'dl.s3.eyebrow': 'From source', 'dl.s3.title': 'Build it yourself',
      'dl.s3.lead': 'You need Python 3.12 or later, Node.js 20 or later with npm, and uv (recommended). The Windows dynamic desktop needs Windows 10/11 with a working Explorer desktop. Run all commands from the repository root.',
      'dl.st1': 'Clone the repository.', 'dl.st2': 'Install and build the frontend.',
      'dl.st3': 'Install the backend dependencies. Without uv, create a virtual environment and install from backend/requirements.txt.',
      'dl.st4': 'Start the app. The backend picks a random free port on 127.0.0.1 and then opens the LumiView application window. A standalone frontend dev server cannot replace the desktop entry, because most features depend on the local backend API.',
      'dl.s4.eyebrow': 'In-app updates', 'dl.s4.title': 'The app updates through the same routes',
      'dl.s4.p1': 'Little Tree Wallpaper checks the same update feed for new versions. Downloads can go through GitHub or one of the mirrors listed above; the channel and the mirror are chosen in Settings.',

      'dev.title': 'Developers — Little Tree Wallpaper',
      'dev.desc': 'Build plugins, themes and wallpaper sources for Little Tree Wallpaper Next, and publish them to the resource store.',
      'dev.h1a': 'Extend', 'dev.h1b': 'Little Tree',
      'dev.lead': 'Plugins, themes and wallpaper sources are plain files. Write one, open a pull request, and it appears in the built-in store.',
      'dev.s1.eyebrow': 'Extension surfaces', 'dev.s1.title': 'Three ways to extend', 'dev.s1.lead': 'Each extension type has its own file format, its own docs and its own entry in the store.',
      'dev.c1.t': 'Plugins (.ltp)', 'dev.c1.p': 'Extend pages, navigation, resource pages, theme variables and dynamic desktop widgets. A plugin is a Python package with a manifest, permissions, declarative UI and a lifecycle.',
      'dev.c2.t': 'Themes (.lttheme)', 'dev.c2.p': 'Customize light and dark semantic colors, the app background, fonts and custom CSS, with background media and font resources.',
      'dev.c3.t': 'Wallpaper sources', 'dev.c3.p': 'Write a source that speaks protocol version 4 to add your own wallpaper provider. Source entries declare protocol_version and are installed from the store or from a file.',
      'dev.s2.eyebrow': 'Publish', 'dev.s2.title': 'Ship to the store',
      'dev.s2.lead': 'The built-in store reads index.json and TOML metadata from a store source. The official source is wallpaper.api.zsxiaoshu.cn, and a custom source can be configured in settings.',
      'dev.st1': 'Fork the official resources repository, where themes, wallpaper sources and plugins are published.',
      'dev.st2': 'Add your entry TOML following the templates in the repository, plus its assets, and open a pull request.',
      'dev.st3': 'Once merged, the resource appears in the built-in store. Each entry needs a download address via download_path / download_url or assets, optionally with sha256 for install verification.',
      'dev.s3.eyebrow': 'Documentation', 'dev.s3.title': 'Read before you build',
      'dev.s3.lead': 'Each surface has its own reference: plugins, themes, versioning and build tooling.',
      'dev.d1.t': 'Plugin development', 'dev.d1.p': 'The .ltp format, manifests, permissions, declarative UI, the Python lifecycle and packaging limits.',
      'dev.d2.t': 'Theme system', 'dev.d2.p': 'The .lttheme format, semantic colors, background media, font resources and custom CSS.',
      'dev.d3.t': 'Versioning spec', 'dev.d3.p': 'Version formats, comparison rules and release conventions for every kind of resource.',
      'dev.d4.t': 'Tooling guide', 'dev.d4.p': 'Build metadata, the PyInstaller workflow and reproducible plugin packaging.',
      'dev.s4.eyebrow': 'Trust model', 'dev.s4.title': 'Say what your extension can access',
      'dev.s4.lead': 'Extensions are powerful because they are not sandboxed. State what yours accesses, and keep the code auditable.',
      'dev.n1.t': 'Plugins run with user permissions', 'dev.n1.p': 'Plugin Python code can access files, the network, processes and environment variables. There is no digital signing or publisher authentication today.',
      'dev.n2.t': 'Themes apply app-wide', 'dev.n2.p': 'Theme CSS applies to the entire interface, and remote media or fonts may issue network requests.',
      'dev.band.title': 'Start with the developer docs', 'dev.band.lead': 'The docs site covers the plugin API and the theme format.',

      'docs.title': 'Docs — Little Tree Wallpaper',
      'docs.desc': 'User guide, plugin and theme development docs, and help for Little Tree Wallpaper Next.',
      'docs.h1a': 'Read', 'docs.h1b': 'the docs',
      'docs.lead': 'The documentation lives on the docs site, in Chinese and English: the wallpaper source protocol, plugin and theme development, and user documentation.',
      'docs.s1.eyebrow': 'Start here', 'docs.s1.title': 'Documentation', 'docs.s1.lead': 'Everything below opens on the docs site in the language you are reading now.',
      'docs.d1.t': 'User guide', 'docs.d1.p': 'Documentation for everyday use.',
      'docs.d2.t': 'Documentation home', 'docs.d2.p': 'The full table of contents.',
      'docs.d3.t': 'Plugin development', 'docs.d3.p': 'Getting started, manifests, context, permissions and publishing metadata.',
      'docs.d4.t': 'Theme system', 'docs.d4.p': 'The .lttheme format, semantic colors, background media and custom CSS.',
      'docs.d5.t': 'Wallpaper sources', 'docs.d5.p': 'The v3 and v4 protocols, and how to migrate from v3 to v4.',
      'docs.d6.t': 'Developer docs', 'docs.d6.p': 'Theme protocol and plugin development.',
      'docs.s2.eyebrow': 'Before you start', 'docs.s2.title': 'Common questions',
      'docs.q1.q': 'Do I need an account?', 'docs.q1.a': 'No. The project itself does not require an account. Some custom image-generation services or wallpaper sources may need their own API keys.',
      'docs.q2.q': 'What needs a network connection?', 'docs.q2.a': 'Online wallpapers, search, web sniffing and AI image generation. Availability depends on the corresponding third-party services.',
      'docs.q3.q': 'Where is my data stored?', 'docs.q3.a': 'In standard per-user directories: config (settings, themes, plugin configuration), data (downloads, wallpaper sources, plugins) and cache (image cache, logs, sniff results, crash reports). Exact paths are shown on the Settings and Help & Feedback pages. Never share your personal config directory.',
      'docs.q4.q': 'Which platforms are supported?', 'docs.q4.a': 'Windows 10/11 is fully supported. macOS has code support and Linux is partial; the dynamic desktop is Windows-only.',
      'docs.q5.q': 'How do I report a problem?', 'docs.q5.a': 'Open an issue and include the app version, operating system, reproduction steps and logs. Logs and crash reports can be viewed and exported from the Help & Feedback page.',
      'docs.s3.eyebrow': 'Help & feedback', 'docs.s3.title': 'Get help', 'docs.s3.lead': 'Bugs, feature requests and security reports all go to GitHub.',
      'docs.h1.t': 'Issue tracker', 'docs.h1.p': 'Bugs and feature requests.',
      'docs.h2.t': 'Contributing', 'docs.h2.p': 'How to propose changes and what to expect in review.',
      'docs.h3.t': 'Security policy', 'docs.h3.p': 'How to report a vulnerability privately.',
      'docs.band.title': 'Still stuck?', 'docs.band.lead': 'Open an issue with your version, system and logs — that is usually enough to reproduce.',

      'about.title': 'About — Little Tree Wallpaper',
      'about.desc': 'Little Tree Wallpaper Next is a local-first, open source desktop wallpaper manager by Little Tree Studio.',
      'about.h1a': 'A little tree,', 'about.h1b': 'grown in the open',
      'about.lead': 'Little Tree Wallpaper Next is a desktop wallpaper manager by Little Tree Studio: it runs locally, needs no account, is open source under AGPL-3.0, and can be extended with your own sources, themes and plugins.',
      'about.s1.eyebrow': 'Principles', 'about.s1.title': 'Three things we hold to',
      'about.c1.t': 'Local first', 'about.c1.p': 'The app runs on your machine and the backend listens only on a local port, protected by a per-launch token. Your library, favorites and settings stay on your computer.',
      'about.c2.t': 'No account', 'about.c2.p': 'No sign-up, and no personal information collected — no name, phone number, email or device ID. Some custom image-generation services or wallpaper sources need their own API keys.',
      'about.c3.t': 'Open source', 'about.c3.p': 'Licensed under the GNU Affero General Public License v3.0. When copying, modifying or distributing the project, comply with its terms.',
      'about.s2.eyebrow': 'The project', 'about.s2.title': 'About Little Tree Wallpaper',
      'about.p1': 'Little Tree Wallpaper brings browsing, search, favorites, creation, dynamic desktops and automation together in one local app. The interface is hosted by LumiView, while a FastAPI backend listens only on a local port protected by a per-launch token. The project is developed in the open on GitHub under the Little Tree Studio organization.',
      'about.p2': 'Little Tree Studio also hosts the documentation site and the official store source for themes, wallpaper sources and plugins.',
      'about.s3.eyebrow': 'Policies', 'about.s3.title': 'Policies and terms',
      'about.l1.t': 'Contributing guidelines', 'about.l1.p': 'How to propose changes.',
      'about.l2.t': 'Security policy', 'about.l2.p': 'How to report a vulnerability.',
      'about.l3.t': 'Disclaimer', 'about.l3.p': 'What the project does and does not promise.',
      'about.l4.t': 'License', 'about.l4.p': 'The full text of the GNU Affero General Public License v3.0.',
      'about.l5.t': 'User agreement', 'about.l5.p': 'The terms that apply when you use Little Tree Wallpaper.',
      'about.l6.t': 'Secondary development agreement', 'about.l6.p': 'What AGPL-3.0 requires when you build on Little Tree Wallpaper.',
      'about.band.title': 'See what it can do', 'about.band.lead': 'Browse the sources, compose a wallpaper, automate the rest.',
    },
    zh: {
      'home.title': '小树壁纸 — Windows 上的开源壁纸管理器',
      'home.desc': '面向 Windows 10/11 的开源桌面壁纸管理器：浏览壁纸源、搜索网页、整理收藏、制作壁纸、动态桌面与自动化，无需注册账号。',
      'home.h1': '按你的方式浏览',
      'home.w.browse': '浏览', 'home.w.automate': '自动化', 'home.w.explore': '探索', 'home.w.generate': '生成',
      'home.line2': '按你的方式',
      'home.btn.download': '下载 Windows 版', 'home.btn.docs': '阅读文档',
      'home.caption': '小树壁纸是 Windows 上的开源壁纸管理器：<br>找壁纸、换壁纸、做壁纸，让桌面动起来。',
      'home.tagline': '一棵小树，<br>在开源中生长',
      'home.stat.sources': '内置壁纸源', 'home.stat.accounts': '需要注册的账号', 'home.stat.license': '开源许可证',
      'home.s5.eyebrow': '功能', 'home.s5.title': '四种方式，把桌面变成你的',
      'home.s5.lead': '从找壁纸到让桌面动起来，四项功能可以单独用，也可以组合起来。',
      'home.t1.p': '六个内置壁纸源，加上你自己的自定义源；收藏夹、标签和历史记录把壁纸整理得井井有条。',
      'home.t1.a': '查看壁纸源',
      'home.t2.p': '在应用启动时、按间隔或按每日时间切换壁纸，提供简单、积木和节点图三种模式；还能把视频变成带小组件的动态桌面。',
      'home.t2.a': '查看自动化',
      'home.t3.p': '通过多个来源搜索图片，也可以直接从网页中提取可用图片。',
      'home.t3.a': '查看搜索与嗅探',
      'home.t4.p': '用内置 AI 服务、多种模型提供商或任意 OpenAI-compatible 接口生成图片，也可以在多图层画布上亲手制作。',
      'home.t4.a': '查看制作与 AI',
      'home.s6.eyebrow': '为什么选小树壁纸', 'home.s6.title': '本地运行，不用注册，开源免费',
      'home.s6.a': '了解项目',
      'home.band.title': '随时可以开始',

      'home.live.eyebrow': '动态桌面', 'home.live.title': '把桌面变成动态场景',
      'home.live.lead': '用本地视频、图片文件夹或收藏夹作为场景，再在上面放上时钟、日期、便笺等小组件。',
      'home.live.alt': '小组件布局编辑器：视频场景上的时钟、日期和便笺',
      'home.live.cap': '小组件布局编辑器',
      'home.live.p1': '场景来源：本地视频、图片、文件夹、收藏夹',
      'home.live.p2': '时钟、日期、便笺等小组件，插件还能扩展更多',
      'home.live.p3': '需要 Windows 10/11 和正常运行的 Explorer 桌面',
      'home.live.fine': '实验性功能：实现依赖 Explorer 桌面的未公开行为，Windows 更新可能影响兼容性。',
      'home.live.finelink': '查看注意事项',
      'home.more.eyebrow': '还有这些', 'home.more.title': '亲手制作，AI 生成，自动切换',
      'home.more.c1.t': '可视化自动化', 'home.more.c1.p': '应用启动、按间隔、按每日时间触发；简单、积木、节点图三种模式。',
      'home.more.c2.t': 'AI 图片生成', 'home.more.c2.p': '内置 AI 服务、多种模型提供商，或任意 OpenAI-compatible 接口。',
      'home.more.c3.t': '壁纸制作', 'home.more.c3.p': '在多图层画布上组合文字、图片、形状、渐变和滤镜；保存 .ltwp 工程，或导出 PNG、JPEG。',
      'home.more.link': '查看全部功能',

      'brand': '小树壁纸',
      'nav.label': '主导航', 'nav.product': '产品', 'nav.dev': '开发者', 'nav.docs': '文档', 'nav.about': '关于', 'nav.menu': '菜单',
      'm.features': '功能', 'm.download': '下载', 'm.releases': '发行版', 'm.source': '源代码', 'm.issues': '问题反馈',
      'm.dev': '概览', 'm.plugin': '插件开发', 'm.theme': '主题系统', 'm.sources': '壁纸源',
      'm.docs': '文档中心', 'm.guide': '使用指南', 'm.home': '文档首页', 'm.legacy': '旧版本',
      'lang.label': '语言',
      'cta': '下载',
      'hint': '↓ 向下滚动了解更多',
      'btn.download': '下载 Windows 版', 'btn.docs': '阅读文档', 'btn.source': '源代码',
      'btn.issues': '问题反馈', 'btn.user': '使用指南', 'btn.devdocs': '开发者文档', 'btn.store': '资源商店',
      'foot.tagline': '面向 Windows 10/11 的开源桌面壁纸管理器。',
      'foot.license': '© 2026 小树工作室（Little Tree Studio）。以 AGPL-3.0 授权。',
      'foot.beta': '2.0 处于 Beta 阶段，不建议用于关键生产环境。',

      'legacy.title': '旧版本 — 小树壁纸',
      'legacy.desc': '小树壁纸旧版本的下载与发布说明：Next 1.0.2026、6.0 和 5.1。',
      'legacy.eyebrow': '归档', 'legacy.h1': '旧版本',
      'legacy.lead': '小树壁纸的上一代版本，留给仍在使用它们的用户。这些版本不再更新，当前版本请前往下载页。',
      'legacy.l1.gen': 'Next · 上一代', 'legacy.l1.name': '小树壁纸 Next 1.0',
      'legacy.l1.desc': '上一代 Flet 版：Material Design 3 界面、本地 AI 标签和插件 API，不包含 2.0 的功能。',
      'legacy.l1.hint': 'SHA-256 与实测路线：下载页的正式版通道',
      'legacy.l2.gen': '更早的版本 · 测试版 rc.2', 'legacy.l2.name': '小树壁纸 6.0',
      'legacy.l2.desc': '更早一代的最后一个测试版：脚本引擎、动态壁纸和更多壁纸源。免安装压缩包，解压后运行里面的程序。',
      'legacy.l2.issues': '已知问题',
      'legacy.l2.i1': '快捷面板点击详情无反应。',
      'legacy.l2.i2': '进入“设置-更新”页后快速切换页面，更新检查结果会显示在其他设置页。',
      'legacy.l3.gen': '更早的版本 · 稳定版', 'legacy.l3.name': '小树壁纸 5.1',
      'legacy.l3.desc': '更早一代的最后一个稳定版：多源壁纸、收藏管理和自动更换，功能较为基础。',
      'legacy.meta.date': '发布于', 'legacy.meta.platform': '平台', 'legacy.meta.size': '大小',
      'legacy.btn.github': 'GitHub', 'legacy.btn.mirror': '镜像', 'legacy.btn.notes': '发布说明', 'legacy.btn.source': '源码', 'legacy.btn.current': '当前版本',
      'legacy.notes.title': '下载前请注意',
      'legacy.n1.t': '不再更新', 'legacy.n1.p': '这些版本不再有新功能或修复。',
      'legacy.n2.t': '仅 Windows', 'legacy.n2.p': '三个版本都只提供 Windows 10/11 x64 构建，其他平台需从源码运行。',
      'legacy.n3.t': '从源码运行', 'legacy.n3.p': '自行编译的版本可能不稳定，不在支持范围内。',
      'legacy.n4.p': '下载即表示同意该协议。',
      'legacy.n5.t': '镜像', 'legacy.n5.p': '镜像链接经过第三方服务 gh-proxy.org，文件与 GitHub 相同。',
      'legacy.n6.t': '更早的版本', 'legacy.n6.p': '更早一代还有更多测试版本在 GitHub 上。',
      'legacy.current': '需要当前版本？',

      'f.title': '功能 — 小树壁纸',
      'f.desc': 'Windows 上的开源壁纸管理器：多来源壁纸、图片搜索与嗅探、收藏整理、多图层制作、AI 图片生成、动态桌面、自动化、主题、资源商店与插件。',
      'f.h1a': '所有壁纸', 'f.h1b': '一处集齐',
      'f.lead': '从找壁纸、做壁纸，到让桌面自动变化：壁纸相关的事都在一个本地应用里完成，不用注册账号。',
      'f.s1.eyebrow': '发现与整理', 'f.s1.title': '浏览、搜索、整理',
      'f.s1.lead': '六个内置壁纸源和你自己的自定义源，全网搜索，以及把壁纸整理好的收藏系统。',
      'f.c1.t': '多来源壁纸', 'f.c1.p': '浏览六个内置壁纸源（每日壁纸、摄影与插画），以及你自己添加的自定义壁纸源。',
      'f.c2.t': '图片搜索与嗅探', 'f.c2.p': '通过多个来源搜索图片，也可以直接从网页中提取可用图片。',
      'f.c3.t': '收藏与整理', 'f.c3.p': '使用收藏夹、标签和历史记录管理壁纸，支持收藏包导入、导出和远程资源本地化。',
      'f.s2.eyebrow': '创作与运行', 'f.s2.title': '制作、生成、动态桌面与自动化',
      'f.s2.lead': '用多图层画布完成自己的作品，用 AI 生成图片并自选服务商，再加上动态桌面与可视化自动化。',
      'f.c4.t': '壁纸制作', 'f.c4.p': '通过多图层画布组合文字、图片、形状、渐变和滤镜，保存 .ltwp 工程或导出 PNG、JPEG。',
      'f.c5.t': 'AI 图片生成', 'f.c5.p': '使用内置 AI 服务、多种模型提供商或任意 OpenAI-compatible 图片生成接口生成图片。',
      'f.c6.t': '动态桌面', 'f.c6.p': '使用本地视频、图片、文件夹或收藏夹创建动态场景，并添加时钟、日期、便笺等桌面小组件。仅支持 Windows。',
      'f.c7.t': '可视化自动化', 'f.c7.p': '在应用启动时、按间隔或按每日时间切换壁纸或执行组合操作，提供简单、积木和节点图三种模式。',
      'f.s3.eyebrow': '定制与扩展', 'f.s3.title': '换肤、安装、扩展',
      'f.s3.lead': '主题可以重塑整个界面，商店提供主题、壁纸源和插件，插件几乎可以扩展任何东西——而且全部来自一个本地应用。',
      'f.c8.t': '主题系统', 'f.c8.p': '自定义浅色与深色语义颜色、应用背景、字体和 CSS，支持主题导入与导出。',
      'f.c9.t': '资源商店', 'f.c9.p': '从内置商店浏览并安装主题、壁纸源和插件，支持官方源与自定义商店源；下载时校验大小与 SHA-256。',
      'f.c10.t': '插件系统', 'f.c10.p': '通过 Python 插件扩展页面、导航、资源页、主题变量和动态桌面小组件。',
      'f.c11.t': '本地运行', 'f.c11.p': '应用在你的电脑上运行：界面是桌面窗口，后端只监听本机端口，并由每次启动生成的令牌保护。',
      'f.s4.eyebrow': '注意事项', 'f.s4.title': '这些限制，使用前先了解', 'f.s4.lead': '动态桌面、自动化和扩展功能比较强大，也各有明确的使用前提。',
      'f.n1.t': '动态桌面仅支持 Windows', 'f.n1.p': '当前实现依赖未公开的 Explorer 桌面窗口行为，Windows 更新或 Explorer 状态变化可能影响兼容性。',
      'f.n2.t': '自动化依赖应用进程', 'f.n2.p': '定时任务只在小树壁纸仍在运行时执行；“应用启动”触发不等同于操作系统开机启动。',
      'f.n3.t': '谨慎导入高级自动化', 'f.n3.p': '高级节点可以执行程序、读写文件、打开 URL 或触发系统电源操作，只应导入可信来源的自动化文件。',
      'f.n4.t': '插件不是沙箱', 'f.n4.p': '插件 Python 代码与应用拥有相同的当前用户权限。当前没有数字签名或发布者认证，只安装可信、可审计的插件。',
      'f.n5.t': '主题也需要信任', 'f.n5.p': '主题的自定义 CSS 会作用于整个应用界面，远程媒体和字体也可能发起网络请求，只导入可信主题。',
      'f.n6.t': '在线内容由第三方提供', 'f.n6.p': '内容、接口、限流策略和区域可用性可能随时变化。使用和传播图片时，请遵守来源站点条款并确认相应版权授权。',
      'f.n7.t': '商店内容由第三方提供', 'f.n7.p': '商店中的主题、壁纸源和插件来自对应作者，安装前请确认来源可信。',
      'f.n8.t': '壁纸仅限个人使用', 'f.n8.p': '壁纸内容来自第三方接口，下载后仅限个人、非商业使用，不得转售或再分发。',
      'f.band.title': '在你的桌面上试试', 'f.band.lead': '支持 Windows 10/11，免费开源，无需注册账号。',

      'dl.title': '下载 — 小树壁纸',
      'dl.desc': '下载小树壁纸 Next（Windows 10/11）。选择正式版或测试版通道，以及最快的下载路线。',
      'dl.h1': '下载',
      'dl.lead': 'Windows 10/11，免费开源，无需注册。选择通道后，本页会实测每条下载路线，并为你选出当前网络下最快的一条。',
      'dl.chan.label': '下载通道', 'dl.chan.stable': '正式版', 'dl.chan.beta': '测试版',
      'dl.go': '下载 Windows 版', 'dl.all': '全部版本与更新日志',
      'dl.routes.title': '下载路线', 'dl.routes.retest': '重新测速', 'dl.routes.auto': '恢复自动', 'dl.routes.best': '最快', 'dl.routes.slow': '慢',
      'dl.tag.official': '官方', 'dl.tag.cn': '国内镜像',
      'dl.region.label': '地区', 'dl.region.cn': '中国大陆', 'dl.region.intl': '其他地区',
      'dl.method': '测速方式：每条路线测 3 次延迟，每个镜像再试传 256 KB，合计约 1 MB 流量，不保存任何数据。浏览器无法测出 GitHub 的速度，因此按延迟和地区判断。',
      'dl.nav.label': '本页内容', 'dl.nav.verify': '校验', 'dl.nav.platforms': '平台', 'dl.nav.source': '源码运行', 'dl.nav.updates': '应用内更新',
      'dl.s1.eyebrow': '校验', 'dl.s1.title': '下载后先校验文件',
      'dl.s1.lead': '镜像由第三方运营。请把下载到的文件的 SHA-256 与下方数值比对，该数值来自应用自身使用的更新源。',
      'dl.spec.ver': '版本', 'dl.spec.file': '文件', 'dl.spec.size': '大小', 'dl.spec.sha': 'SHA-256', 'dl.spec.notes': '更新日志', 'dl.copy': '复制',
      'dl.s1.fine': '文件名和哈希随上方所选通道变化。该命令会输出当前文件夹中这个文件的哈希。',
      'dl.s2.eyebrow': '平台支持', 'dl.s2.title': '各平台支持情况',
      'dl.s2.lead': '当前发布和测试以 Windows 为主。Linux 对 GNOME、KDE Plasma、XFCE、Cinnamon、MATE、Deepin、LXQt/LXDE、Hyprland 和 Sway 等环境提供适配，但实际效果取决于桌面环境、显示服务器和已安装工具。',
      'dl.s2.note': '在线壁纸、搜索、网页嗅探和 AI 图片生成需要网络连接，服务可用性取决于对应的第三方接口。',
      'dl.th1': '平台', 'dl.th2': '静态壁纸', 'dl.th3': '核心管理功能', 'dl.th4': '动态桌面', 'dl.th5': '说明',
      'dl.r1c1': 'Windows 10/11', 'dl.r1c2': '支持', 'dl.r1c3': '支持', 'dl.r1c4': '实验性支持', 'dl.r1c5': '功能最完整；动态桌面依赖 Explorer WorkerW',
      'dl.r2c1': 'macOS', 'dl.r2c2': '代码支持', 'dl.r2c3': '原则上支持', 'dl.r2c4': '不支持', 'dl.r2c5': '源码运行和打包需自行验证 AppKit 与系统权限',
      'dl.r3c1': 'Linux', 'dl.r3c2': '部分支持', 'dl.r3c3': '原则上支持', 'dl.r3c4': '不支持', 'dl.r3c5': '静态壁纸依赖桌面环境及 gsettings、feh 等可用工具',
      'dl.s3.eyebrow': '源码运行', 'dl.s3.title': '自己构建',
      'dl.s3.lead': '需要 Python 3.12 或更高版本、Node.js 20 或更高版本及 npm，推荐安装 uv。Windows 动态桌面需要 Windows 10/11 与正常运行的 Explorer 桌面。以下命令均从仓库根目录执行。',
      'dl.st1': '克隆仓库。', 'dl.st2': '安装并构建前端。',
      'dl.st3': '安装后端依赖。不使用 uv 时，可以创建虚拟环境并按 backend/requirements.txt 安装。',
      'dl.st4': '启动应用。后端会在 127.0.0.1 上选择随机空闲端口，随后打开 LumiView 应用窗口。前端开发服务器不能独立替代桌面入口，因为大部分功能依赖本地后端 API。',
      'dl.s4.eyebrow': '应用内更新', 'dl.s4.title': '应用内更新走同一组路线',
      'dl.s4.p1': '小树壁纸会从同一个更新源检查新版本。下载可以走 GitHub，也可以走上表中的镜像；通道和镜像都在设置中选择。',

      'dev.title': '开发者 — 小树壁纸',
      'dev.desc': '为小树壁纸 Next 开发插件、主题和壁纸源，并发布到资源商店。',
      'dev.h1a': '扩展', 'dev.h1b': '小树壁纸',
      'dev.lead': '插件、主题和壁纸源都是普通文件：写好一份，提交 Pull Request，就会出现在内置商店里。',
      'dev.s1.eyebrow': '扩展方式', 'dev.s1.title': '三种扩展', 'dev.s1.lead': '每种扩展都有自己的文件格式、文档和商店条目。',
      'dev.c1.t': '插件（.ltp）', 'dev.c1.p': '扩展页面、导航、资源页、主题变量和动态桌面小组件。插件是带清单、权限、声明式 UI 和生命周期的 Python 包。',
      'dev.c2.t': '主题（.lttheme）', 'dev.c2.p': '自定义浅色与深色语义颜色、应用背景、字体和自定义 CSS，可包含背景媒体与字体资源。',
      'dev.c3.t': '壁纸源', 'dev.c3.p': '编写支持协议版本 4 的壁纸源，接入你自己的壁纸提供方。壁纸源条目需声明 protocol_version，可从商店或文件安装。',
      'dev.s2.eyebrow': '发布', 'dev.s2.title': '发布到商店',
      'dev.s2.lead': '内置商店从商店源读取 index.json 与 TOML 元数据。官方源为 wallpaper.api.zsxiaoshu.cn，也可以在设置中切换自定义源。',
      'dev.st1': 'Fork 官方资源仓库，主题、壁纸源和插件都在这里发布。',
      'dev.st2': '按照仓库内的模板编写条目 TOML 并通过 Pull Request 提交资源文件。',
      'dev.st3': '合并后即可在内置商店中浏览和安装。每个条目需通过 download_path / download_url 或 assets 提供下载地址，可选附带 sha256 供安装校验。',
      'dev.s3.eyebrow': '开发文档', 'dev.s3.title': '动手之前先读文档',
      'dev.s3.lead': '插件、主题、版本规范和构建工具，各有一份文档。',
      'dev.d1.t': '插件开发', 'dev.d1.p': '.ltp 格式、清单、权限、声明式 UI、Python 生命周期和打包限制。',
      'dev.d2.t': '主题系统', 'dev.d2.p': '.lttheme 格式、语义颜色、背景媒体、字体资源和自定义 CSS。',
      'dev.d3.t': '版本规范', 'dev.d3.p': '各类资源的版本号格式、比较规则和发布约定。',
      'dev.d4.t': '工具说明', 'dev.d4.p': '构建元数据、PyInstaller 流程和可复现插件打包。',
      'dev.s4.eyebrow': '信任模型', 'dev.s4.title': '在 README 里写明它能访问什么',
      'dev.s4.lead': '扩展强大，正因为它不是沙箱。请写明它会访问什么，并保持代码可审计。',
      'dev.n1.t': '插件以用户权限运行', 'dev.n1.p': '插件 Python 代码可以访问文件、网络、进程和环境变量。当前没有数字签名或发布者认证。',
      'dev.n2.t': '主题作用于整个应用', 'dev.n2.p': '主题的自定义 CSS 会作用于整个应用界面，远程媒体和字体也可能发起网络请求。',
      'dev.band.title': '从开发者文档开始', 'dev.band.lead': '文档站涵盖插件 API、主题格式和壁纸源协议。',

      'docs.title': '文档 — 小树壁纸',
      'docs.desc': '小树壁纸 Next 的使用指南、插件与主题开发文档，以及帮助反馈。',
      'docs.h1a': '阅读', 'docs.h1b': '文档',
      'docs.lead': '文档站在线提供中英双语内容：壁纸源协议、插件与主题开发，以及使用文档。',
      'docs.s1.eyebrow': '从这里开始', 'docs.s1.title': '文档', 'docs.s1.lead': '以下内容都会在文档站以当前语言打开。',
      'docs.d1.t': '使用指南', 'docs.d1.p': '面向日常使用的文档。',
      'docs.d2.t': '文档首页', 'docs.d2.p': '完整目录。',
      'docs.d3.t': '插件开发', 'docs.d3.p': '开始制作插件、清单、上下文、权限和发布元数据。',
      'docs.d4.t': '主题系统', 'docs.d4.p': '.lttheme 格式、语义颜色、背景媒体和自定义 CSS。',
      'docs.d5.t': '壁纸源', 'docs.d5.p': 'v3 与 v4 协议，以及从 v3 迁移到 v4 的方法。',
      'docs.d6.t': '开发者文档', 'docs.d6.p': '主题协议与插件开发。',
      'docs.s2.eyebrow': '使用前', 'docs.s2.title': '常见问题',
      'docs.q1.q': '需要注册账号吗？', 'docs.q1.a': '不需要。项目本身不要求注册账号；部分自定义图片生成服务或壁纸源可能需要单独配置 API Key。',
      'docs.q2.q': '哪些功能需要联网？', 'docs.q2.a': '在线壁纸、搜索、网页嗅探和 AI 图片生成。服务可用性取决于对应的第三方接口。',
      'docs.q3.q': '数据保存在哪里？', 'docs.q3.a': '保存在标准的用户目录中：配置（应用设置、主题和插件配置）、数据（下载内容、壁纸源、插件及插件数据）和缓存（图片缓存、日志、网页嗅探结果和异常退出报告）。具体路径可在“设置”和“帮助与反馈”页面中查看或打开。请勿将个人配置目录提交到仓库或直接分享给他人。',
      'docs.q4.q': '支持哪些平台？', 'docs.q4.a': '完整支持 Windows 10/11；macOS 有代码支持，Linux 部分支持；动态桌面仅支持 Windows。',
      'docs.q5.q': '如何反馈问题？', 'docs.q5.a': '提交 issue 并附上应用版本、操作系统、复现步骤和日志。日志与异常退出报告可在“帮助与反馈”页面中查看和导出。',
      'docs.s3.eyebrow': '帮助与反馈', 'docs.s3.title': '获取帮助', 'docs.s3.lead': 'Bug、功能建议和安全报告都提交到 GitHub。',
      'docs.h1.t': '问题反馈', 'docs.h1.p': 'Bug 与功能建议。',
      'docs.h2.t': '贡献指南', 'docs.h2.p': '如何提出改动，以及评审中会遇到什么。',
      'docs.h3.t': '安全政策', 'docs.h3.p': '如何私下报告漏洞。',
      'docs.band.title': '还是没解决？', 'docs.band.lead': '带上版本、系统和日志提交 issue，通常这就足够复现问题。',

      'about.title': '关于 — 小树壁纸',
      'about.desc': '小树壁纸 Next 是小树工作室出品的本地优先、开源桌面壁纸管理器。',
      'about.h1a': '一棵小树，', 'about.h1b': '在开源中生长',
      'about.lead': '小树壁纸 Next 是小树工作室出品的桌面壁纸管理器：本地运行、不用注册、以 AGPL-3.0 开源，壁纸源、主题和插件都可以自己写。',
      'about.s1.eyebrow': '原则', 'about.s1.title': '我们坚持的三件事',
      'about.c1.t': '本地优先', 'about.c1.p': '应用在你的电脑上运行，后端只监听本机端口，并由每次启动生成的令牌保护。壁纸库、收藏和设置都留在本机。',
      'about.c2.t': '无需账号', 'about.c2.p': '不用注册账号，也不收集姓名、手机号、邮箱等个人信息。部分自定义图片生成服务或壁纸源需要你自己配置 API Key。',
      'about.c3.t': '开源', 'about.c3.p': '采用 GNU Affero General Public License v3.0 授权。复制、修改或分发本项目时，请遵守该许可证的条款。',
      'about.s2.eyebrow': '项目', 'about.s2.title': '关于小树壁纸',
      'about.p1': '小树壁纸把壁纸浏览、搜索、收藏、制作、动态桌面和自动化放在一个本地应用里。界面由 LumiView 承载，FastAPI 后端只监听本机端口，并使用每次启动生成的令牌保护本地 API。项目在 GitHub 的 Little Tree Studio 组织下公开开发。',
      'about.p2': '小树工作室同时托管文档站，以及主题、壁纸源和插件的官方商店源。',
      'about.s3.eyebrow': '政策与条款', 'about.s3.title': '条款与政策',
      'about.l1.t': '贡献指南', 'about.l1.p': '如何提出改动。',
      'about.l2.t': '安全政策', 'about.l2.p': '如何报告漏洞。',
      'about.l3.t': '免责声明', 'about.l3.p': '项目承诺什么、不承诺什么。',
      'about.l4.t': '许可证', 'about.l4.p': 'GNU Affero General Public License v3.0 全文。',
      'about.l5.t': '用户服务协议', 'about.l5.p': '使用小树壁纸时适用的条款。',
      'about.l6.t': '二次开发协议', 'about.l6.p': '在 Little Tree Wallpaper 基础上二次开发时，AGPL-3.0 有哪些要求。',
      'about.band.title': '看看它能做什么', 'about.band.lead': '浏览壁纸源、制作一张壁纸，剩下的交给自动化。',
    },
  };
  const saved = {
    get() { try { return localStorage.getItem('ltw-lang'); } catch { return null; } },
    set(v) { try { localStorage.setItem('ltw-lang', v); } catch { /* storage unavailable */ } },
  };
  function applyLang(lang) {
    const t = I18N[lang], root = document.documentElement;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = t[root.dataset.title];
    $('meta[name="description"]').content = t[root.dataset.desc];
    for (const el of $$('[data-i18n]')) el.textContent = t[el.dataset.i18n];
    for (const el of $$('[data-i18n-html]')) el.innerHTML = t[el.dataset.i18nHtml];
    for (const el of $$('[data-i18n-aria]')) el.setAttribute('aria-label', t[el.dataset.i18nAria]);
    for (const el of $$('[data-href-en], [data-href-zh]')) {
      const url = lang === 'zh' ? el.dataset.hrefZh : el.dataset.hrefEn;
      el.hidden = !url;
      if (url) el.href = url;
    }
    for (const b of $$('.lang button')) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    window.dispatchEvent(new CustomEvent('ltw:lang', { detail: lang }));
  }
  const forced = new URLSearchParams(location.search).get('lang');
  let lang = forced === 'zh' || forced === 'en' ? forced
    : saved.get() || ((navigator.language || 'en').toLowerCase().startsWith('zh') ? 'zh' : 'en');
  applyLang(lang);
  for (const b of $$('.lang button')) b.addEventListener('click', () => {
    lang = b.dataset.lang;
    saved.set(lang);
    applyLang(lang);
  });

  /* ── nav ── */
  const page = location.pathname.split('/').pop() || 'index.html';
  for (const a of $$('a[href]')) if (a.getAttribute('href') === page) a.setAttribute('aria-current', 'page');
  const menus = $$('.menu, .burger');
  for (const m of menus) m.addEventListener('toggle', () => {
    if (m.open) for (const o of menus) if (o !== m) o.open = false;
  });
  document.addEventListener('pointerdown', e => {
    for (const m of menus) if (m.open && !m.contains(e.target)) m.open = false;
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    for (const m of menus) if (m.open) { m.open = false; m.querySelector('summary').focus(); }
  });

  /* ── home hero: every animated value is a pure function of one clock ──
     window.heroClock is a long Web Animation; pause it and set currentTime (ms) to seek. */
  const words = $$('.word');
  if (!words.length) return;
  const SLOT = 1750, ENTER = 500, LEAVE = 420, DELAY = 60, XFADE = 770, STILL = 1000, N = words.length;
  const icos = words.map(w => $('.ico', w));
  const layers = $$('.layer');   // DOM order = cycle order
  const layersBox = $('.layers');
  const primary = $('.btn--primary');
  const TAU = Math.PI * 2;
  const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
  const easeOut = v => 1 - (1 - v) ** 3;
  const smooth = v => v * v * (3 - 2 * v);
  let shown = -1;

  function render(t) {
    const n = Math.floor(t / SLOT), i = n % N, tau = t - n * SLOT;

    // word: rise in, then blur up and out
    if (i !== shown) {
      words.forEach((w, k) => { if (k !== i) { w.style.opacity = 0; w.style.filter = 'none'; } });
      shown = i;
    }
    const e = easeOut(clamp01(tau / ENTER));
    const l = clamp01((tau - (SLOT - LEAVE)) / LEAVE) ** 3;
    const blur = (1 - e) * 10 + l * 8;
    words[i].style.opacity = (e * (1 - l)).toFixed(4);
    words[i].style.transform = `translateY(${((1 - e) * .32 - l * .16).toFixed(4)}em) scale(${(.96 + .04 * e).toFixed(4)})`;
    words[i].style.filter = blur > .05 ? `blur(${blur.toFixed(2)}px)` : 'none';

    // icon: pop in 60 ms later, then float
    const e2 = easeOut(clamp01((tau - DELAY) / ENTER));
    icos[i].style.transform = `translateY(${(.028 * Math.sin(TAU * t / 2600)).toFixed(4)}em) rotate(${(3 * Math.sin(TAU * t / 3400 + 1) - 14 * (1 - e2)).toFixed(3)}deg) scale(${(.7 + .3 * e2).toFixed(4)})`;

    // panel: crossfade across the 0.77 s window centred on each word change.
    // The layer later in the cycle paints on top and does the fading; the one under it stays opaque.
    const b = Math.round(t / SLOT);
    const p = b === 0 ? 1 : smooth(clamp01((t - (b * SLOT - XFADE / 2)) / XFADE));
    const from = (b + N - 1) % N, to = b % N;
    layers.forEach((el, k) => {
      el.style.opacity = k === to ? (to > from ? p : 1) : k === from ? (from > to ? 1 - p : p < 1 ? 1 : 0) : 0;
    });

    // slow drift so nothing is ever frozen
    layersBox.style.transform = `translate3d(${(2.2 * Math.sin(TAU * t / 23000)).toFixed(3)}%, ${(1.6 * Math.sin(TAU * t / 17000 + 1.3)).toFixed(3)}%, 0) scale(1.08)`;

    // download button fills while the last word holds, then releases
    const f = i === N - 1
      ? easeOut(clamp01((tau - 150) / 400)) * (1 - smooth(clamp01((tau - (SLOT - LEAVE - 400)) / 400)))
      : 0;
    primary.style.setProperty('--fill', f.toFixed(3));
    primary.classList.toggle('is-filled', f > .5);
  }

  const clock = document.documentElement.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 86400000, iterations: Infinity });
  window.heroClock = clock;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0;
  const tick = () => { render(clock.currentTime || 0); raf = requestAnimationFrame(tick); };
  function sync() {
    cancelAnimationFrame(raf);
    if (reduced.matches) { clock.pause(); render(STILL); }
    else { clock.play(); tick(); }
  }
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', () => {
    if (reduced.matches) return;
    if (document.hidden) clock.pause(); else clock.play();
  });
  sync();
})();
