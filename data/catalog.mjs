// Explicit package identifiers and verified official mobile store links.
export const APPS = [
  {
    "id": "chrome",
    "name": "Google Chrome",
    "category": "browsers",
    "description": {
      "tr": "Web tarayıcısı",
      "en": "Fast, familiar browsing with Google services."
    },
    "icon": "assets/apps/chrome.png",
    "windows": "Google.Chrome",
    "macos": {
      "kind": "cask",
      "id": "google-chrome"
    },
    "android": "https://play.google.com/store/apps/details?id=com.android.chrome",
    "ios": "https://apps.apple.com/us/app/google-chrome/id535886823",
    "linux": "com.google.Chrome"
  },
  {
    "id": "firefox",
    "name": "Mozilla Firefox",
    "category": "browsers",
    "description": {
      "tr": "Bağımsız web tarayıcısı",
      "en": "Independent, privacy-focused open-source browser."
    },
    "icon": "assets/apps/firefox.png",
    "windows": "Mozilla.Firefox",
    "linux": "org.mozilla.firefox",
    "macos": {
      "kind": "cask",
      "id": "firefox"
    },
    "android": "https://play.google.com/store/apps/details?id=org.mozilla.firefox",
    "ios": "https://apps.apple.com/us/app/firefox-fast-private-browser/id989804926"
  },
  {
    "id": "brave",
    "name": "Brave",
    "category": "browsers",
    "description": {
      "tr": "Gizlilik odaklı tarayıcı",
      "en": "Privacy-first browser with built-in blocking."
    },
    "icon": "assets/apps/brave.png",
    "windows": "Brave.Brave",
    "linux": "com.brave.Browser",
    "macos": {
      "kind": "cask",
      "id": "brave-browser"
    },
    "android": "https://play.google.com/store/apps/details?id=com.brave.browser",
    "ios": "https://apps.apple.com/us/app/brave-browser-search-engine/id1052879175"
  },
  {
    "id": "opera",
    "name": "Opera",
    "category": "browsers",
    "description": {
      "tr": "Web tarayıcısı",
      "en": "Feature-rich browser with workspace tools."
    },
    "icon": "assets/apps/opera.png",
    "windows": "Opera.Opera",
    "macos": {
      "kind": "cask",
      "id": "opera"
    },
    "android": "https://play.google.com/store/apps/details?id=com.opera.browser",
    "ios": "https://apps.apple.com/us/app/opera-browser-with-vpn/id1411869974"
  },
  {
    "id": "7zip",
    "name": "7-Zip",
    "category": "utilities",
    "description": {
      "tr": "Dosya sıkıştırma",
      "en": "Compact, open-source file archiver."
    },
    "icon": "assets/apps/7zip.png",
    "windows": "7zip.7zip",
    "aliases": [
      "7zip",
      "zip",
      "arşiv"
    ]
  },
  {
    "id": "winrar",
    "name": "WinRAR",
    "category": "utilities",
    "description": {
      "tr": "Arşiv yöneticisi",
      "en": "Classic archive manager for Windows."
    },
    "icon": "assets/apps/winrar.png",
    "windows": "RARLab.WinRAR"
  },
  {
    "id": "everything",
    "name": "Everything",
    "category": "utilities",
    "description": {
      "tr": "Hızlı dosya arama",
      "en": "Instant file-name search for Windows."
    },
    "icon": "assets/apps/everything.png",
    "windows": "voidtools.Everything"
  },
  {
    "id": "powertoys",
    "name": "PowerToys",
    "category": "utilities",
    "description": {
      "tr": "Windows yardımcı araçları",
      "en": "Microsoft's advanced Windows utility suite."
    },
    "icon": "assets/apps/powertoys.png",
    "windows": "Microsoft.PowerToys"
  },
  {
    "id": "sharex",
    "name": "ShareX",
    "category": "utilities",
    "description": {
      "tr": "Ekran görüntüsü ve kayıt",
      "en": "Powerful screenshot and capture workflow."
    },
    "icon": "assets/apps/sharex.png",
    "windows": "ShareX.ShareX"
  },
  {
    "id": "anydesk",
    "name": "AnyDesk",
    "category": "utilities",
    "description": {
      "tr": "Uzak masaüstü",
      "en": "Lightweight remote desktop access."
    },
    "icon": "assets/apps/anydesk.png",
    "windows": "AnyDeskSoftwareGmbH.AnyDesk",
    "macos": {
      "kind": "cask",
      "id": "anydesk"
    },
    "android": "https://play.google.com/store/apps/details?id=com.anydesk.anydeskandroid",
    "ios": "https://apps.apple.com/us/app/anydesk-remote-desktop/id1176131273",
    "linux": "com.anydesk.Anydesk"
  },
  {
    "id": "vlc",
    "name": "VLC",
    "category": "media",
    "description": {
      "tr": "Video ve müzik oynatıcı",
      "en": "Plays almost any audio or video format."
    },
    "icon": "assets/apps/vlc.png",
    "windows": "VideoLAN.VLC",
    "linux": "org.videolan.VLC",
    "macos": {
      "kind": "cask",
      "id": "vlc"
    },
    "android": "https://play.google.com/store/apps/details?id=org.videolan.vlc",
    "ios": "https://apps.apple.com/us/app/vlc-media-player/id650377962"
  },
  {
    "id": "spotify",
    "name": "Spotify",
    "category": "media",
    "description": {
      "tr": "Müzik ve podcast",
      "en": "Music and podcast streaming."
    },
    "icon": "assets/apps/spotify.png",
    "windows": "Spotify.Spotify",
    "linux": "com.spotify.Client",
    "macos": {
      "kind": "cask",
      "id": "spotify"
    },
    "android": "https://play.google.com/store/apps/details?id=com.spotify.music",
    "ios": "https://apps.apple.com/us/app/spotify-music-and-podcasts/id324684580"
  },
  {
    "id": "discord",
    "name": "Discord",
    "category": "communication",
    "description": {
      "tr": "Sesli ve yazılı sohbet",
      "en": "Voice, video and community chat."
    },
    "icon": "assets/apps/discord.png",
    "windows": "Discord.Discord",
    "linux": "com.discordapp.Discord",
    "macos": {
      "kind": "cask",
      "id": "discord"
    },
    "android": "https://play.google.com/store/apps/details?id=com.discord",
    "ios": "https://apps.apple.com/us/app/discord-talk-play-hang-out/id985746746"
  },
  {
    "id": "telegram",
    "name": "Telegram",
    "category": "communication",
    "description": {
      "tr": "Mesajlaşma",
      "en": "Fast cloud messaging across devices."
    },
    "icon": "assets/apps/telegram.png",
    "windows": "Telegram.TelegramDesktop",
    "linux": "org.telegram.desktop",
    "macos": {
      "kind": "cask",
      "id": "telegram"
    },
    "android": "https://play.google.com/store/apps/details?id=org.telegram.messenger",
    "ios": "https://apps.apple.com/us/app/telegram-messenger/id686449807"
  },
  {
    "id": "whatsapp",
    "name": "WhatsApp",
    "category": "communication",
    "description": {
      "tr": "Mesajlaşma ve arama",
      "en": "Desktop messaging and calls."
    },
    "icon": "assets/apps/whatsapp.png",
    "windows": "WhatsApp.WhatsApp",
    "macos": {
      "kind": "cask",
      "id": "whatsapp"
    },
    "android": "https://play.google.com/store/apps/details?id=com.whatsapp",
    "ios": "https://apps.apple.com/us/app/whatsapp/id310633997"
  },
  {
    "id": "slack",
    "name": "Slack",
    "category": "communication",
    "description": {
      "tr": "Ekip iletişimi",
      "en": "Team messaging and collaboration."
    },
    "icon": "assets/apps/slack.png",
    "windows": "SlackTechnologies.Slack",
    "linux": "com.slack.Slack",
    "macos": {
      "kind": "cask",
      "id": "slack"
    },
    "android": "https://play.google.com/store/apps/details?id=com.Slack",
    "ios": "https://apps.apple.com/us/app/slack/id618783545"
  },
  {
    "id": "zoom",
    "name": "Zoom",
    "category": "communication",
    "description": {
      "tr": "Görüntülü toplantı",
      "en": "Video meetings and screen sharing."
    },
    "icon": "assets/apps/zoom.png",
    "windows": "Zoom.Zoom",
    "linux": "us.zoom.Zoom",
    "macos": {
      "kind": "cask",
      "id": "zoom"
    },
    "android": "https://play.google.com/store/apps/details?id=us.zoom.videomeetings",
    "ios": "https://apps.apple.com/us/app/zoom-workplace/id546505307"
  },
  {
    "id": "teams",
    "name": "Microsoft Teams",
    "category": "communication",
    "description": {
      "tr": "Toplantı ve ekip çalışması",
      "en": "Meetings, chat and Microsoft 365 teamwork."
    },
    "icon": "assets/apps/teams.png",
    "windows": "Microsoft.Teams",
    "macos": {
      "kind": "cask",
      "id": "microsoft-teams"
    },
    "android": "https://play.google.com/store/apps/details?id=com.microsoft.teams",
    "ios": "https://apps.apple.com/us/app/microsoft-teams/id1113153706"
  },
  {
    "id": "vscode",
    "name": "Visual Studio Code",
    "category": "developer",
    "description": {
      "tr": "Kod editörü",
      "en": "Extensible code editor from Microsoft."
    },
    "icon": "assets/apps/vscode.png",
    "windows": "Microsoft.VisualStudioCode",
    "linux": "com.visualstudio.code",
    "macos": {
      "kind": "cask",
      "id": "visual-studio-code"
    },
    "aliases": [
      "VS Code",
      "vscode",
      "visual studio"
    ]
  },
  {
    "id": "git",
    "name": "Git",
    "category": "developer",
    "description": {
      "tr": "Sürüm kontrolü",
      "en": "Distributed version control, the essential CLI."
    },
    "icon": "assets/apps/git.png",
    "windows": "Git.Git",
    "macos": {
      "kind": "formula",
      "id": "git"
    }
  },
  {
    "id": "github-desktop",
    "name": "GitHub Desktop",
    "category": "developer",
    "description": {
      "tr": "Görsel Git istemcisi",
      "en": "Visual Git workflow for GitHub repositories."
    },
    "icon": "assets/apps/github-desktop.png",
    "windows": "GitHub.GitHubDesktop",
    "macos": {
      "kind": "cask",
      "id": "github"
    }
  },
  {
    "id": "docker",
    "name": "Docker Desktop",
    "category": "developer",
    "description": {
      "tr": "Konteyner geliştirme",
      "en": "Containers, Compose and local development."
    },
    "icon": "assets/apps/docker.png",
    "windows": "Docker.DockerDesktop",
    "macos": {
      "kind": "cask",
      "id": "docker-desktop"
    }
  },
  {
    "id": "toolbox",
    "name": "JetBrains Toolbox",
    "category": "developer",
    "description": {
      "tr": "JetBrains uygulama yöneticisi",
      "en": "Manage JetBrains IDEs and updates."
    },
    "icon": "assets/apps/toolbox.svg",
    "windows": "JetBrains.Toolbox",
    "macos": {
      "kind": "cask",
      "id": "jetbrains-toolbox"
    }
  },
  {
    "id": "notepadplusplus",
    "name": "Notepad++",
    "category": "developer",
    "description": {
      "tr": "Metin ve kod editörü",
      "en": "Fast Windows text and source editor."
    },
    "icon": "assets/apps/notepadplusplus.png",
    "windows": "Notepad++.Notepad++"
  },
  {
    "id": "obsidian",
    "name": "Obsidian",
    "category": "productivity",
    "description": {
      "tr": "Bağlantılı notlar",
      "en": "Local-first notes connected by links."
    },
    "icon": "assets/apps/obsidian.png",
    "windows": "Obsidian.Obsidian",
    "linux": "md.obsidian.Obsidian",
    "macos": {
      "kind": "cask",
      "id": "obsidian"
    },
    "android": "https://play.google.com/store/apps/details?id=md.obsidian",
    "ios": "https://apps.apple.com/us/app/obsidian-connected-notes/id1557175442"
  },
  {
    "id": "notion",
    "name": "Notion",
    "category": "productivity",
    "description": {
      "tr": "Notlar ve çalışma alanı",
      "en": "Docs, projects, notes and collaborative workspace."
    },
    "icon": "assets/apps/notion.png",
    "windows": "Notion.Notion",
    "macos": {
      "kind": "cask",
      "id": "notion"
    },
    "android": "https://play.google.com/store/apps/details?id=notion.id",
    "ios": "https://apps.apple.com/us/app/notion-notes-tasks-ai/id1232780281"
  },
  {
    "id": "libreoffice",
    "name": "LibreOffice",
    "category": "productivity",
    "description": {
      "tr": "Ofis uygulamaları",
      "en": "Open-source office productivity suite."
    },
    "icon": "assets/apps/libreoffice.png",
    "windows": "TheDocumentFoundation.LibreOffice",
    "linux": "org.libreoffice.LibreOffice",
    "macos": {
      "kind": "cask",
      "id": "libreoffice"
    }
  },
  {
    "id": "steam",
    "name": "Steam",
    "category": "gaming",
    "description": {
      "tr": "Oyun kütüphanesi",
      "en": "PC games library, store and community."
    },
    "icon": "assets/apps/steam.png",
    "windows": "Valve.Steam",
    "linux": "com.valvesoftware.Steam",
    "macos": {
      "kind": "cask",
      "id": "steam"
    },
    "android": "https://play.google.com/store/apps/details?id=com.valvesoftware.android.steam.community",
    "ios": "https://apps.apple.com/us/app/steam-mobile/id495369748",
    "mobileName": "Steam Mobile",
    "mobileDescription": {
      "tr": "Kütüphane, mağaza ve Steam Guard",
      "en": "Library, store and Steam Guard"
    }
  },
  {
    "id": "epicgames",
    "name": "Epic Games",
    "category": "gaming",
    "description": {
      "tr": "Oyun mağazası",
      "en": "Epic Games Store desktop launcher."
    },
    "icon": "assets/apps/epicgames.png",
    "windows": "EpicGames.EpicGamesLauncher"
  },
  {
    "id": "gog",
    "name": "GOG Galaxy",
    "category": "gaming",
    "description": {
      "tr": "Oyun kütüphanesi",
      "en": "DRM-free games library and launcher."
    },
    "icon": "assets/apps/gog.png",
    "windows": "GOG.Galaxy"
  },
  {
    "id": "ea",
    "name": "EA app",
    "category": "gaming",
    "description": {
      "tr": "EA oyun kütüphanesi",
      "en": "Electronic Arts game library and launcher."
    },
    "icon": "assets/apps/ea.png",
    "windows": "ElectronicArts.EADesktop"
  },
  {
    "id": "qbittorrent",
    "name": "qBittorrent",
    "category": "internet",
    "description": {
      "tr": "BitTorrent istemcisi",
      "en": "Clean open-source BitTorrent client."
    },
    "icon": "assets/apps/qbittorrent.svg",
    "windows": "qBittorrent.qBittorrent",
    "linux": "org.qbittorrent.qBittorrent"
  },
  {
    "id": "github-mobile",
    "name": "GitHub Mobile",
    "category": "developer",
    "description": {
      "tr": "Kod inceleme, issue ve bildirimler",
      "en": "Code reviews, issues and notifications"
    },
    "icon": "assets/apps/github-mobile.png",
    "android": "https://play.google.com/store/apps/details?id=com.github.android",
    "ios": "https://apps.apple.com/us/app/github/id1477376905"
  },
  {
    "id": "edge",
    "name": "Microsoft Edge",
    "category": "browsers",
    "description": {
      "tr": "Microsoft'un web tarayıcısı",
      "en": "Microsoft's cross-platform web browser."
    },
    "icon": "assets/apps/edge.png",
    "windows": "Microsoft.Edge",
    "macos": {
      "kind": "cask",
      "id": "microsoft-edge"
    },
    "linux": "com.microsoft.Edge"
  },
  {
    "id": "vivaldi",
    "name": "Vivaldi",
    "category": "browsers",
    "description": {
      "tr": "Özelleştirilebilir web tarayıcısı",
      "en": "Customizable browser with built-in productivity tools."
    },
    "icon": "assets/apps/vivaldi.png",
    "windows": "Vivaldi.Vivaldi",
    "macos": {
      "kind": "cask",
      "id": "vivaldi"
    },
    "linux": "com.vivaldi.Vivaldi"
  },
  {
    "id": "operagx",
    "name": "Opera GX",
    "category": "browsers",
    "description": {
      "tr": "Oyuncular için web tarayıcısı",
      "en": "Gaming browser with resource controls."
    },
    "icon": "assets/apps/operagx.png",
    "windows": "Opera.OperaGX",
    "macos": {
      "kind": "cask",
      "id": "opera-gx"
    }
  },
  {
    "id": "librewolf",
    "name": "LibreWolf",
    "category": "browsers",
    "description": {
      "tr": "Gizlilik odaklı Firefox türevi",
      "en": "Independent Firefox-based browser focused on privacy."
    },
    "icon": "assets/apps/librewolf.png",
    "windows": "LibreWolf.LibreWolf",
    "macos": {
      "kind": "cask",
      "id": "librewolf"
    },
    "linux": "io.gitlab.librewolf-community"
  },
  {
    "id": "tor-browser",
    "name": "Tor Browser",
    "category": "browsers",
    "description": {
      "tr": "Tor ağıyla özel tarama",
      "en": "Private browsing through the Tor network."
    },
    "icon": "assets/apps/tor-browser.png",
    "windows": "TorProject.TorBrowser",
    "macos": {
      "kind": "cask",
      "id": "tor-browser"
    },
    "linux": "org.torproject.torbrowser-launcher"
  },
  {
    "id": "paintnet",
    "name": "paint.net",
    "category": "design",
    "description": {
      "tr": "Hafif fotoğraf ve görsel düzenleme",
      "en": "Lightweight image and photo editor for Windows."
    },
    "icon": "assets/apps/paintnet.png",
    "windows": "dotPDN.PaintDotNet"
  },
  {
    "id": "gimp",
    "name": "GIMP",
    "category": "design",
    "description": {
      "tr": "Gelişmiş görsel düzenleme",
      "en": "Open-source image editing and photo retouching."
    },
    "icon": "assets/apps/gimp.png",
    "windows": "GIMP.GIMP.3",
    "macos": {
      "kind": "cask",
      "id": "gimp"
    },
    "linux": "org.gimp.GIMP"
  },
  {
    "id": "krita",
    "name": "Krita",
    "category": "design",
    "description": {
      "tr": "Dijital çizim ve boyama",
      "en": "Professional digital painting and illustration."
    },
    "icon": "assets/apps/krita.png",
    "windows": "KDE.Krita",
    "macos": {
      "kind": "cask",
      "id": "krita"
    },
    "linux": "org.kde.krita"
  },
  {
    "id": "inkscape",
    "name": "Inkscape",
    "category": "design",
    "description": {
      "tr": "Vektörel çizim ve tasarım",
      "en": "Open-source vector graphics editor."
    },
    "icon": "assets/apps/inkscape.png",
    "windows": "Inkscape.Inkscape",
    "macos": {
      "kind": "cask",
      "id": "inkscape"
    },
    "linux": "org.inkscape.Inkscape"
  },
  {
    "id": "blender",
    "name": "Blender",
    "category": "design",
    "description": {
      "tr": "3B modelleme ve animasyon",
      "en": "3D modeling, animation and rendering."
    },
    "icon": "assets/apps/blender.png",
    "windows": "BlenderFoundation.Blender",
    "macos": {
      "kind": "cask",
      "id": "blender"
    },
    "linux": "org.blender.Blender"
  },
  {
    "id": "figma",
    "name": "Figma",
    "category": "design",
    "description": {
      "tr": "Arayüz ve prototip tasarımı",
      "en": "Collaborative interface design and prototyping."
    },
    "icon": "assets/apps/figma.png",
    "windows": "Figma.Figma",
    "macos": {
      "kind": "cask",
      "id": "figma"
    }
  },
  {
    "id": "freecad",
    "name": "FreeCAD",
    "category": "design",
    "description": {
      "tr": "Parametrik 3B CAD tasarımı",
      "en": "Parametric 3D CAD modeling."
    },
    "icon": "assets/apps/freecad.png",
    "windows": "FreeCAD.FreeCAD",
    "macos": {
      "kind": "cask",
      "id": "freecad"
    },
    "linux": "org.freecad.FreeCAD"
  },
  {
    "id": "openscad",
    "name": "OpenSCAD",
    "category": "design",
    "description": {
      "tr": "Kodla 3B model tasarımı",
      "en": "Create precise 3D models with code."
    },
    "icon": "assets/apps/openscad.png",
    "windows": "OpenSCAD.OpenSCAD",
    "linux": "org.openscad.OpenSCAD"
  },
  {
    "id": "kicad",
    "name": "KiCad",
    "category": "design",
    "description": {
      "tr": "Elektronik devre ve PCB tasarımı",
      "en": "Electronic schematic and PCB design."
    },
    "icon": "assets/apps/kicad.png",
    "windows": "KiCad.KiCad",
    "macos": {
      "kind": "cask",
      "id": "kicad"
    },
    "linux": "org.kicad.KiCad"
  },
  {
    "id": "prusaslicer",
    "name": "PrusaSlicer",
    "category": "design",
    "description": {
      "tr": "3B yazıcı için dilimleme",
      "en": "Prepare models for 3D printing."
    },
    "icon": "assets/apps/prusaslicer.png",
    "windows": "Prusa3D.PrusaSlicer",
    "macos": {
      "kind": "cask",
      "id": "prusaslicer"
    },
    "linux": "com.prusa3d.PrusaSlicer"
  },
  {
    "id": "orcaslicer",
    "name": "OrcaSlicer",
    "category": "design",
    "description": {
      "tr": "3B baskı hazırlama ve dilimleme",
      "en": "Advanced model slicing for 3D printers."
    },
    "icon": "assets/apps/orcaslicer.png",
    "windows": "SoftFever.OrcaSlicer",
    "macos": {
      "kind": "cask",
      "id": "orcaslicer"
    }
  },
  {
    "id": "cura",
    "name": "UltiMaker Cura",
    "category": "design",
    "description": {
      "tr": "3B yazıcı modeli hazırlama",
      "en": "Accessible slicing software for 3D printing."
    },
    "icon": "assets/apps/cura.png",
    "windows": "Ultimaker.Cura",
    "macos": {
      "kind": "cask",
      "id": "ultimaker-cura"
    },
    "linux": "com.ultimaker.cura"
  },
  {
    "id": "darktable",
    "name": "darktable",
    "category": "design",
    "description": {
      "tr": "RAW fotoğraf iş akışı",
      "en": "Non-destructive RAW photography workflow."
    },
    "icon": "assets/apps/darktable.png",
    "windows": "darktable.darktable",
    "linux": "org.darktable.Darktable"
  },
  {
    "id": "rawtherapee",
    "name": "RawTherapee",
    "category": "design",
    "description": {
      "tr": "RAW fotoğraf düzenleme",
      "en": "Advanced RAW photo processing."
    },
    "icon": "assets/apps/rawtherapee.png",
    "windows": "RawTherapee.RawTherapee",
    "macos": {
      "kind": "cask",
      "id": "rawtherapee"
    },
    "linux": "com.rawtherapee.RawTherapee"
  },
  {
    "id": "obs-studio",
    "name": "OBS Studio",
    "category": "media",
    "description": {
      "tr": "Canlı yayın ve ekran kaydı",
      "en": "Live streaming and screen recording."
    },
    "icon": "assets/apps/obs-studio.png",
    "windows": "OBSProject.OBSStudio",
    "macos": {
      "kind": "cask",
      "id": "obs"
    },
    "linux": "com.obsproject.Studio"
  },
  {
    "id": "audacity",
    "name": "Audacity",
    "category": "media",
    "description": {
      "tr": "Ses kaydı ve düzenleme",
      "en": "Multi-track audio recording and editing."
    },
    "icon": "assets/apps/audacity.png",
    "windows": "Audacity.Audacity",
    "macos": {
      "kind": "cask",
      "id": "audacity"
    },
    "linux": "org.audacityteam.Audacity"
  },
  {
    "id": "handbrake",
    "name": "HandBrake",
    "category": "media",
    "description": {
      "tr": "Video dönüştürme ve sıkıştırma",
      "en": "Open-source video transcoding and compression."
    },
    "icon": "assets/apps/handbrake.png",
    "windows": "HandBrake.HandBrake",
    "macos": {
      "kind": "cask",
      "id": "handbrake-app"
    },
    "linux": "fr.handbrake.ghb"
  },
  {
    "id": "kdenlive",
    "name": "Kdenlive",
    "category": "media",
    "description": {
      "tr": "Çok kanallı video düzenleme",
      "en": "Non-linear multi-track video editing."
    },
    "icon": "assets/apps/kdenlive.png",
    "windows": "KDE.Kdenlive",
    "macos": {
      "kind": "cask",
      "id": "kdenlive"
    },
    "linux": "org.kde.kdenlive"
  },
  {
    "id": "shotcut",
    "name": "Shotcut",
    "category": "media",
    "description": {
      "tr": "Esnek video düzenleme",
      "en": "Cross-platform video editing."
    },
    "icon": "assets/apps/shotcut.png",
    "windows": "Meltytech.Shotcut",
    "macos": {
      "kind": "cask",
      "id": "shotcut"
    },
    "linux": "org.shotcut.Shotcut"
  },
  {
    "id": "openshot",
    "name": "OpenShot",
    "category": "media",
    "description": {
      "tr": "Kolay video düzenleme",
      "en": "Approachable open-source video editor."
    },
    "icon": "assets/apps/openshot.png",
    "windows": "OpenShot.OpenShot",
    "macos": {
      "kind": "cask",
      "id": "openshot-video-editor"
    },
    "linux": "org.openshot.OpenShot"
  },
  {
    "id": "aimp",
    "name": "AIMP",
    "category": "media",
    "description": {
      "tr": "Hafif müzik oynatıcı",
      "en": "Lightweight audio player with library tools."
    },
    "icon": "assets/apps/aimp.png",
    "windows": "AIMP.AIMP"
  },
  {
    "id": "foobar2000",
    "name": "foobar2000",
    "category": "media",
    "description": {
      "tr": "Özelleştirilebilir ses oynatıcı",
      "en": "Advanced customizable audio player."
    },
    "icon": "assets/apps/foobar2000.png",
    "windows": "PeterPawlowski.foobar2000",
    "macos": {
      "kind": "cask",
      "id": "foobar2000"
    }
  },
  {
    "id": "jellyfin",
    "name": "Jellyfin Media Player",
    "category": "media",
    "description": {
      "tr": "Kişisel medya sunucusu istemcisi",
      "en": "Desktop player for your Jellyfin media server."
    },
    "icon": "assets/apps/jellyfin.png",
    "windows": "Jellyfin.JellyfinMediaPlayer",
    "macos": {
      "kind": "cask",
      "id": "jellyfin-media-player"
    }
  },
  {
    "id": "stremio",
    "name": "Stremio",
    "category": "media",
    "description": {
      "tr": "Medya kütüphanesi ve oynatıcı",
      "en": "Organize and watch media in one place."
    },
    "icon": "assets/apps/stremio.png",
    "windows": "Stremio.Stremio",
    "macos": {
      "kind": "cask",
      "id": "stremio"
    },
    "linux": "com.stremio.Stremio"
  },
  {
    "id": "sublime-text",
    "name": "Sublime Text",
    "category": "developer",
    "description": {
      "tr": "Hızlı metin ve kod editörü",
      "en": "Fast, extensible text and source code editor."
    },
    "icon": "assets/apps/sublime-text.png",
    "windows": "SublimeHQ.SublimeText.4",
    "macos": {
      "kind": "cask",
      "id": "sublime-text"
    }
  },
  {
    "id": "zed",
    "name": "Zed",
    "category": "developer",
    "description": {
      "tr": "Hızlı ve ortak çalışılan kod editörü",
      "en": "High-performance collaborative code editor."
    },
    "icon": "assets/apps/zed.png",
    "windows": "ZedIndustries.Zed",
    "macos": {
      "kind": "cask",
      "id": "zed"
    },
    "linux": "dev.zed.Zed"
  },
  {
    "id": "cursor",
    "name": "Cursor",
    "category": "developer",
    "description": {
      "tr": "Yapay zekâ destekli kod editörü",
      "en": "AI-assisted code editor."
    },
    "icon": "assets/apps/cursor.png",
    "windows": "Anysphere.Cursor",
    "macos": {
      "kind": "cask",
      "id": "cursor"
    }
  },
  {
    "id": "vscodium",
    "name": "VSCodium",
    "category": "developer",
    "description": {
      "tr": "Açık kaynak kod editörü",
      "en": "Community-driven open-source code editor."
    },
    "icon": "assets/apps/vscodium.png",
    "windows": "VSCodium.VSCodium",
    "macos": {
      "kind": "cask",
      "id": "vscodium"
    },
    "linux": "com.vscodium.codium"
  },
  {
    "id": "android-studio",
    "name": "Android Studio",
    "category": "developer",
    "description": {
      "tr": "Android uygulama geliştirme",
      "en": "Official IDE for Android application development."
    },
    "icon": "assets/apps/android-studio.png",
    "windows": "Google.AndroidStudio",
    "macos": {
      "kind": "cask",
      "id": "android-studio"
    },
    "linux": "com.google.AndroidStudio"
  },
  {
    "id": "intellij-idea",
    "name": "IntelliJ IDEA",
    "category": "developer",
    "description": {
      "tr": "Java ve Kotlin geliştirme ortamı",
      "en": "Development environment for Java and Kotlin."
    },
    "icon": "assets/apps/intellij-idea.png",
    "windows": "JetBrains.IntelliJIDEA.Community",
    "macos": {
      "kind": "cask",
      "id": "intellij-idea-ce"
    },
    "linux": "com.jetbrains.IntelliJ-IDEA-Community"
  },
  {
    "id": "pycharm",
    "name": "PyCharm",
    "category": "developer",
    "description": {
      "tr": "Python geliştirme ortamı",
      "en": "Python development environment."
    },
    "icon": "assets/apps/pycharm.png",
    "windows": "JetBrains.PyCharm.Community",
    "macos": {
      "kind": "cask",
      "id": "pycharm-ce"
    },
    "linux": "com.jetbrains.PyCharm-Community"
  },
  {
    "id": "postman",
    "name": "Postman",
    "category": "developer",
    "description": {
      "tr": "API geliştirme ve test",
      "en": "Build, test and collaborate on APIs."
    },
    "icon": "assets/apps/postman.png",
    "windows": "Postman.Postman",
    "macos": {
      "kind": "cask",
      "id": "postman"
    },
    "linux": "com.getpostman.Postman"
  },
  {
    "id": "insomnia",
    "name": "Insomnia",
    "category": "developer",
    "description": {
      "tr": "API istemcisi ve test araçları",
      "en": "API client for development and testing."
    },
    "icon": "assets/apps/insomnia.png",
    "windows": "Insomnia.Insomnia",
    "macos": {
      "kind": "cask",
      "id": "insomnia"
    },
    "linux": "rest.insomnia.Insomnia"
  },
  {
    "id": "dbeaver",
    "name": "DBeaver Community",
    "category": "developer",
    "description": {
      "tr": "Veritabanı yönetimi",
      "en": "Universal database management application."
    },
    "icon": "assets/apps/dbeaver.png",
    "windows": "DBeaver.DBeaver.Community",
    "macos": {
      "kind": "cask",
      "id": "dbeaver-community"
    },
    "linux": "io.dbeaver.DBeaverCommunity"
  },
  {
    "id": "sqlite-browser",
    "name": "DB Browser for SQLite",
    "category": "developer",
    "description": {
      "tr": "SQLite veritabanı düzenleme",
      "en": "Visual editor for SQLite databases."
    },
    "icon": "assets/apps/sqlite-browser.png",
    "windows": "DBBrowserForSQLite.DBBrowserForSQLite",
    "macos": {
      "kind": "cask",
      "id": "db-browser-for-sqlite"
    },
    "linux": "org.sqlitebrowser.sqlitebrowser"
  },
  {
    "id": "putty",
    "name": "PuTTY",
    "category": "developer",
    "description": {
      "tr": "SSH ve terminal bağlantıları",
      "en": "SSH, serial and terminal connection client."
    },
    "icon": "assets/apps/putty.png",
    "windows": "PuTTY.PuTTY",
    "linux": "uk.org.greenend.chiark.sgtatham.putty"
  },
  {
    "id": "winscp",
    "name": "WinSCP",
    "category": "developer",
    "description": {
      "tr": "SFTP ve FTP dosya aktarımı",
      "en": "Secure SFTP and FTP file transfer for Windows."
    },
    "icon": "assets/apps/winscp.png",
    "windows": "WinSCP.WinSCP"
  },
  {
    "id": "filezilla",
    "name": "FileZilla",
    "category": "developer",
    "description": {
      "tr": "FTP ve SFTP istemcisi",
      "en": "Cross-platform FTP and SFTP client."
    },
    "icon": "assets/apps/filezilla.png",
    "linux": "org.filezillaproject.Filezilla"
  },
  {
    "id": "windows-terminal",
    "name": "Windows Terminal",
    "category": "developer",
    "description": {
      "tr": "Modern Windows terminali",
      "en": "Modern multi-tab terminal for Windows."
    },
    "icon": "assets/apps/windows-terminal.png",
    "windows": "Microsoft.WindowsTerminal"
  },
  {
    "id": "rufus",
    "name": "Rufus",
    "category": "utilities",
    "description": {
      "tr": "Önyüklenebilir USB hazırlama",
      "en": "Create bootable USB drives."
    },
    "icon": "assets/apps/rufus.png",
    "windows": "Rufus.Rufus"
  },
  {
    "id": "balena-etcher",
    "name": "balenaEtcher",
    "category": "utilities",
    "description": {
      "tr": "USB ve SD karta imaj yazma",
      "en": "Flash OS images to USB drives and SD cards."
    },
    "icon": "assets/apps/balena-etcher.png",
    "windows": "Balena.Etcher",
    "macos": {
      "kind": "cask",
      "id": "balenaetcher"
    }
  },
  {
    "id": "ventoy",
    "name": "Ventoy",
    "category": "utilities",
    "description": {
      "tr": "Çoklu işletim sistemli USB",
      "en": "Boot multiple operating system images from one USB."
    },
    "icon": "assets/apps/ventoy.png",
    "windows": "Ventoy.Ventoy"
  },
  {
    "id": "peazip",
    "name": "PeaZip",
    "category": "utilities",
    "description": {
      "tr": "Arşiv oluşturma ve açma",
      "en": "Open-source file archiver and compression tool."
    },
    "icon": "assets/apps/peazip.png",
    "windows": "Giorgiotani.Peazip",
    "linux": "io.github.peazip.PeaZip"
  },
  {
    "id": "nanazip",
    "name": "NanaZip",
    "category": "utilities",
    "description": {
      "tr": "Windows için modern arşiv yöneticisi",
      "en": "Modern file archiver integrated with Windows."
    },
    "icon": "assets/apps/nanazip.png",
    "windows": "M2Team.NanaZip"
  },
  {
    "id": "bulk-crap-uninstaller",
    "name": "Bulk Crap Uninstaller",
    "category": "utilities",
    "description": {
      "tr": "Toplu program kaldırma",
      "en": "Remove many unwanted programs in one workflow."
    },
    "icon": "assets/apps/bulk-crap-uninstaller.png",
    "windows": "Klocman.BulkCrapUninstaller"
  },
  {
    "id": "unigetui",
    "name": "UniGetUI",
    "category": "utilities",
    "description": {
      "tr": "Paket yöneticileri için görsel arayüz",
      "en": "Graphical manager for multiple package sources."
    },
    "icon": "assets/apps/unigetui.png",
    "windows": "Devolutions.UniGetUI"
  },
  {
    "id": "hwinfo",
    "name": "HWiNFO",
    "category": "utilities",
    "description": {
      "tr": "Donanım bilgisi ve sensör takibi",
      "en": "Hardware information and sensor monitoring."
    },
    "icon": "assets/apps/hwinfo.png",
    "windows": "REALiX.HWiNFO"
  },
  {
    "id": "wiztree",
    "name": "WizTree",
    "category": "utilities",
    "description": {
      "tr": "Hızlı disk alanı analizi",
      "en": "Fast disk space analysis for Windows."
    },
    "icon": "assets/apps/wiztree.png",
    "windows": "AntibodySoftware.WizTree"
  },
  {
    "id": "freefilesync",
    "name": "FreeFileSync",
    "category": "utilities",
    "description": {
      "tr": "Klasör eşitleme ve yedekleme",
      "en": "Folder synchronization and backup."
    },
    "icon": "assets/apps/freefilesync.png",
    "macos": {
      "kind": "cask",
      "id": "freefilesync"
    },
    "linux": "org.freefilesync.FreeFileSync"
  },
  {
    "id": "localsend",
    "name": "LocalSend",
    "category": "utilities",
    "description": {
      "tr": "Yerel ağda dosya paylaşımı",
      "en": "Share files directly across devices on your network."
    },
    "icon": "assets/apps/localsend.png",
    "windows": "LocalSend.LocalSend",
    "macos": {
      "kind": "cask",
      "id": "localsend"
    },
    "linux": "org.localsend.localsend_app",
    "mobileDescription": {
      "tr": "Yerel ağda dosya paylaşımı",
      "en": "Share files over your local network"
    },
    "android": "https://play.google.com/store/apps/details?id=org.localsend.localsend_app",
    "ios": "https://apps.apple.com/us/app/localsend/id1661733229",
    "aliases": [
      "dosya paylaşımı",
      "file transfer"
    ]
  },
  {
    "id": "kde-connect",
    "name": "KDE Connect",
    "category": "utilities",
    "description": {
      "tr": "Telefon ve bilgisayarı bağlama",
      "en": "Connect your phone and desktop devices."
    },
    "icon": "assets/apps/kde-connect.png",
    "windows": "KDE.KDEConnect",
    "mobileDescription": {
      "tr": "Telefon ve bilgisayar bağlantısı",
      "en": "Connect your phone and computer"
    },
    "android": "https://play.google.com/store/apps/details?id=org.kde.kdeconnect_tp",
    "ios": "https://apps.apple.com/us/app/kde-connect/id1580245991",
    "aliases": [
      "KDEConnect"
    ]
  },
  {
    "id": "rustdesk",
    "name": "RustDesk",
    "category": "utilities",
    "description": {
      "tr": "Açık kaynak uzak masaüstü",
      "en": "Open-source remote desktop application."
    },
    "icon": "assets/apps/rustdesk.png",
    "macos": {
      "kind": "cask",
      "id": "rustdesk"
    },
    "linux": "com.rustdesk.RustDesk"
  },
  {
    "id": "espanso",
    "name": "Espanso",
    "category": "utilities",
    "description": {
      "tr": "Metin kısayolları ve genişletme",
      "en": "Text expansion and reusable typing shortcuts."
    },
    "icon": "assets/apps/espanso.png",
    "windows": "Espanso.Espanso",
    "macos": {
      "kind": "cask",
      "id": "espanso"
    }
  },
  {
    "id": "keepassxc",
    "name": "KeePassXC",
    "category": "security",
    "description": {
      "tr": "Yerel parola kasası",
      "en": "Secure offline password manager."
    },
    "icon": "assets/apps/keepassxc.png",
    "windows": "KeePassXCTeam.KeePassXC",
    "macos": {
      "kind": "cask",
      "id": "keepassxc"
    },
    "linux": "org.keepassxc.KeePassXC"
  },
  {
    "id": "veracrypt",
    "name": "VeraCrypt",
    "category": "security",
    "description": {
      "tr": "Dosya ve disk şifreleme",
      "en": "Encrypt drives, volumes and files."
    },
    "icon": "assets/apps/veracrypt.png",
    "windows": "IDRIX.VeraCrypt",
    "macos": {
      "kind": "cask",
      "id": "veracrypt"
    }
  },
  {
    "id": "cryptomator",
    "name": "Cryptomator",
    "category": "security",
    "description": {
      "tr": "Bulut dosyalarını şifreleme",
      "en": "Encrypt your files before uploading them to the cloud."
    },
    "icon": "assets/apps/cryptomator.png",
    "windows": "Cryptomator.Cryptomator",
    "macos": {
      "kind": "cask",
      "id": "cryptomator"
    },
    "linux": "org.cryptomator.Cryptomator"
  },
  {
    "id": "heroic",
    "name": "Heroic Games Launcher",
    "category": "gaming",
    "description": {
      "tr": "Epic ve GOG oyun istemcisi",
      "en": "Open-source launcher for Epic, GOG and more."
    },
    "icon": "assets/apps/heroic.png",
    "windows": "HeroicGamesLauncher.HeroicGamesLauncher",
    "macos": {
      "kind": "cask",
      "id": "heroic"
    },
    "linux": "com.heroicgameslauncher.hgl"
  },
  {
    "id": "lutris",
    "name": "Lutris",
    "category": "gaming",
    "description": {
      "tr": "Linux oyun kütüphanesi",
      "en": "Manage and launch games on Linux."
    },
    "icon": "assets/apps/lutris.png",
    "linux": "net.lutris.Lutris"
  },
  {
    "id": "playnite",
    "name": "Playnite",
    "category": "gaming",
    "description": {
      "tr": "Birleşik oyun kütüphanesi",
      "en": "Unify your games in one desktop library."
    },
    "icon": "assets/apps/playnite.png",
    "windows": "Playnite.Playnite"
  },
  {
    "id": "prism-launcher",
    "name": "Prism Launcher",
    "category": "gaming",
    "description": {
      "tr": "Minecraft sürüm ve mod yönetimi",
      "en": "Manage Minecraft instances and mod packs."
    },
    "icon": "assets/apps/prism-launcher.png",
    "windows": "PrismLauncher.PrismLauncher",
    "macos": {
      "kind": "cask",
      "id": "prismlauncher"
    },
    "linux": "org.prismlauncher.PrismLauncher"
  },
  {
    "id": "itch",
    "name": "itch",
    "category": "gaming",
    "description": {
      "tr": "Bağımsız oyun keşfi ve yönetimi",
      "en": "Discover and manage independent games."
    },
    "icon": "assets/apps/itch.png",
    "windows": "ItchIo.Itch",
    "macos": {
      "kind": "cask",
      "id": "itch"
    },
    "linux": "io.itch.itch"
  },
  {
    "id": "ubisoft-connect",
    "name": "Ubisoft Connect",
    "category": "gaming",
    "description": {
      "tr": "Ubisoft oyun istemcisi",
      "en": "Ubisoft game launcher and library."
    },
    "icon": "assets/apps/ubisoft-connect.png",
    "windows": "Ubisoft.Connect"
  },
  {
    "id": "calibre",
    "name": "calibre",
    "category": "productivity",
    "description": {
      "tr": "E-kitap arşivi ve dönüştürme",
      "en": "Manage, read and convert e-books."
    },
    "icon": "assets/apps/calibre.png",
    "windows": "calibre.calibre",
    "macos": {
      "kind": "cask",
      "id": "calibre"
    },
    "linux": "com.calibre_ebook.calibre"
  },
  {
    "id": "zotero",
    "name": "Zotero",
    "category": "education",
    "description": {
      "tr": "Kaynak ve araştırma yönetimi",
      "en": "Collect, organize and cite research sources."
    },
    "icon": "assets/apps/zotero.png",
    "windows": "DigitalScholar.Zotero",
    "macos": {
      "kind": "cask",
      "id": "zotero"
    },
    "linux": "org.zotero.Zotero"
  },
  {
    "id": "anki",
    "name": "Anki",
    "category": "education",
    "description": {
      "tr": "Aralıklı tekrar ve bilgi kartları",
      "en": "Spaced repetition and study flashcards."
    },
    "icon": "assets/apps/anki.png",
    "windows": "Anki.Anki",
    "macos": {
      "kind": "cask",
      "id": "anki"
    },
    "linux": "net.ankiweb.Anki"
  },
  {
    "id": "sumatrapdf",
    "name": "SumatraPDF",
    "category": "productivity",
    "description": {
      "tr": "Hafif PDF ve e-kitap okuyucu",
      "en": "Lightweight PDF and e-book reader."
    },
    "icon": "assets/apps/sumatrapdf.png",
    "windows": "SumatraPDF.SumatraPDF"
  },
  {
    "id": "pdfsam",
    "name": "PDFsam Basic",
    "category": "productivity",
    "description": {
      "tr": "PDF bölme ve birleştirme",
      "en": "Split and merge PDF documents."
    },
    "icon": "assets/apps/pdfsam.png",
    "windows": "PDFsam.PDFsam",
    "macos": {
      "kind": "cask",
      "id": "pdfsam-basic"
    }
  },
  {
    "id": "pdf24",
    "name": "PDF24 Creator",
    "category": "productivity",
    "description": {
      "tr": "PDF oluşturma ve düzenleme",
      "en": "Create, convert and edit PDF documents."
    },
    "icon": "assets/apps/pdf24.png",
    "windows": "geeksoftwareGmbH.PDF24Creator"
  },
  {
    "id": "thunderbird",
    "name": "Thunderbird",
    "category": "communication",
    "description": {
      "tr": "E-posta ve takvim istemcisi",
      "en": "Email, calendar and contacts on your desktop."
    },
    "icon": "assets/apps/thunderbird.png",
    "windows": "Mozilla.Thunderbird",
    "macos": {
      "kind": "cask",
      "id": "thunderbird"
    }
  },
  {
    "id": "bruno",
    "name": "Bruno",
    "category": "developer",
    "description": {
      "tr": "Yerel dosyalı API istemcisi",
      "en": "Offline-first API client with local collections."
    },
    "icon": "assets/apps/bruno.png",
    "windows": "Bruno.Bruno",
    "macos": {
      "kind": "cask",
      "id": "bruno"
    },
    "linux": "com.usebruno.Bruno"
  },
  {
    "id": "revo-uninstaller",
    "name": "Revo Uninstaller",
    "category": "utilities",
    "description": {
      "tr": "Program ve artık dosya kaldırma",
      "en": "Remove programs and leftover files."
    },
    "icon": "assets/apps/revo-uninstaller.png",
    "windows": "RevoUninstaller.RevoUninstaller"
  },
  {
    "id": "powershell",
    "name": "PowerShell",
    "category": "developer",
    "description": {
      "tr": "Komut satırı ve otomasyon",
      "en": "Cross-platform shell and automation tools."
    },
    "icon": "assets/apps/powershell.png",
    "windows": "Microsoft.PowerShell"
  },
  {
    "id": "autohotkey",
    "name": "AutoHotkey",
    "category": "utilities",
    "description": {
      "tr": "Klavye kısayolu ve otomasyon",
      "en": "Keyboard shortcuts and desktop automation."
    },
    "icon": "assets/apps/autohotkey.png",
    "windows": "AutoHotkey.AutoHotkey"
  },
  {
    "id": "youtube",
    "name": "YouTube",
    "category": "media",
    "description": {
      "tr": "Video ve kanallar",
      "en": "Videos and channels"
    },
    "icon": "assets/apps/youtube.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.android.youtube",
    "ios": "https://apps.apple.com/us/app/youtube/id544007664"
  },
  {
    "id": "youtube-music",
    "name": "YouTube Music",
    "category": "media",
    "description": {
      "tr": "Müzik ve çalma listeleri",
      "en": "Music and playlists"
    },
    "icon": "assets/apps/youtube-music.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.android.apps.youtube.music",
    "ios": "https://apps.apple.com/us/app/youtube-music/id1017492454"
  },
  {
    "id": "google-photos",
    "name": "Google Photos",
    "category": "cloud",
    "description": {
      "tr": "Fotoğraf ve video yedekleme",
      "en": "Photo and video backup"
    },
    "icon": "assets/apps/google-photos.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.android.apps.photos",
    "ios": "https://apps.apple.com/us/app/google-photos-backup-edit/id962194608",
    "aliases": [
      "Google Fotoğraflar",
      "fotoğraf yedekleme"
    ]
  },
  {
    "id": "google-drive",
    "name": "Google Drive",
    "category": "cloud",
    "description": {
      "tr": "Bulut dosyaları ve paylaşım",
      "en": "Cloud files and sharing"
    },
    "icon": "assets/apps/google-drive.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.android.apps.docs",
    "ios": "https://apps.apple.com/us/app/google-drive/id507874739",
    "windows": "Google.GoogleDrive",
    "macos": {
      "kind": "cask",
      "id": "google-drive"
    }
  },
  {
    "id": "google-maps",
    "name": "Google Maps",
    "category": "internet",
    "description": {
      "tr": "Harita ve navigasyon",
      "en": "Maps and navigation"
    },
    "icon": "assets/apps/google-maps.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.android.apps.maps",
    "ios": "https://apps.apple.com/us/app/google-maps/id585027354",
    "aliases": [
      "Google Haritalar",
      "navigasyon"
    ]
  },
  {
    "id": "waze",
    "name": "Waze",
    "category": "internet",
    "description": {
      "tr": "Trafik ve yol tarifi",
      "en": "Traffic and directions"
    },
    "icon": "assets/apps/waze.png",
    "android": "https://play.google.com/store/apps/details?id=com.waze",
    "ios": "https://apps.apple.com/us/app/waze-navigation-live-traffic/id323229106"
  },
  {
    "id": "google-translate",
    "name": "Google Translate",
    "category": "education",
    "description": {
      "tr": "Metin, ses ve kamera çevirisi",
      "en": "Text, voice and camera translation"
    },
    "icon": "assets/apps/google-translate.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.android.apps.translate",
    "ios": "https://apps.apple.com/us/app/google-translate/id414706506",
    "aliases": [
      "Google Çeviri",
      "çeviri",
      "translate"
    ]
  },
  {
    "id": "google-keep",
    "name": "Google Keep",
    "category": "productivity",
    "description": {
      "tr": "Hızlı notlar ve listeler",
      "en": "Quick notes and lists"
    },
    "icon": "assets/apps/google-keep.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.android.keep",
    "ios": "https://apps.apple.com/us/app/google-keep-notes-and-lists/id1029207872",
    "aliases": [
      "not",
      "notes"
    ]
  },
  {
    "id": "google-calendar",
    "name": "Google Calendar",
    "category": "productivity",
    "description": {
      "tr": "Takvim ve planlama",
      "en": "Calendar and planning"
    },
    "icon": "assets/apps/google-calendar.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.android.calendar",
    "ios": "https://apps.apple.com/us/app/google-calendar-get-organized/id909319292",
    "aliases": [
      "Google Takvim"
    ]
  },
  {
    "id": "google-docs",
    "name": "Google Docs",
    "category": "productivity",
    "description": {
      "tr": "Belge yazma ve paylaşma",
      "en": "Write and share documents"
    },
    "icon": "assets/apps/google-docs.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.android.apps.docs.editors.docs",
    "ios": "https://apps.apple.com/us/app/google-docs/id842842640",
    "aliases": [
      "Google Dokümanlar",
      "belge"
    ]
  },
  {
    "id": "google-sheets",
    "name": "Google Sheets",
    "category": "productivity",
    "description": {
      "tr": "E-tablolar ve hesaplamalar",
      "en": "Spreadsheets and calculations"
    },
    "icon": "assets/apps/google-sheets.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.android.apps.docs.editors.sheets",
    "ios": "https://apps.apple.com/us/app/google-sheets/id842849113",
    "aliases": [
      "Google E-Tablolar",
      "tablo"
    ]
  },
  {
    "id": "google-slides",
    "name": "Google Slides",
    "category": "productivity",
    "description": {
      "tr": "Sunum hazırlama",
      "en": "Create presentations"
    },
    "icon": "assets/apps/google-slides.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.android.apps.docs.editors.slides",
    "ios": "https://apps.apple.com/us/app/google-slides/id879478102",
    "aliases": [
      "Google Slaytlar",
      "sunum"
    ]
  },
  {
    "id": "gmail",
    "name": "Gmail",
    "category": "communication",
    "description": {
      "tr": "E-posta ve gelen kutusu",
      "en": "Email and inbox"
    },
    "icon": "assets/apps/gmail.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.android.gm",
    "ios": "https://apps.apple.com/us/app/gmail-email-by-google/id422689480"
  },
  {
    "id": "google-meet",
    "name": "Google Meet",
    "category": "communication",
    "description": {
      "tr": "Görüntülü görüşme ve toplantı",
      "en": "Video calls and meetings"
    },
    "icon": "assets/apps/google-meet.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.android.apps.tachyon",
    "ios": "https://apps.apple.com/us/app/google-meet/id1096918571"
  },
  {
    "id": "google-earth",
    "name": "Google Earth Pro",
    "category": "education",
    "description": {
      "tr": "Dünyayı üç boyutlu keşfet",
      "en": "Explore the world in 3D"
    },
    "icon": "assets/apps/google-earth.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.earth",
    "ios": "https://apps.apple.com/us/app/google-earth/id293622097",
    "windows": "Google.EarthPro",
    "macos": {
      "kind": "cask",
      "id": "google-earth-pro"
    },
    "mobileName": "Google Earth",
    "mobileDescription": {
      "tr": "Dünyayı üç boyutlu keşfet",
      "en": "Explore the world in 3D"
    }
  },
  {
    "id": "files-google",
    "name": "Files by Google",
    "category": "utilities",
    "description": {
      "tr": "Dosya yönetimi ve alan temizleme",
      "en": "File management and storage cleanup"
    },
    "icon": "assets/apps/files-google.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.android.apps.nbu.files",
    "aliases": [
      "Google Dosyalar",
      "dosya"
    ]
  },
  {
    "id": "google-lens",
    "name": "Google Lens",
    "category": "utilities",
    "description": {
      "tr": "Kamera ile arama ve metin tarama",
      "en": "Visual search and text scanning"
    },
    "icon": "assets/apps/google-lens.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.ar.lens",
    "aliases": [
      "Google Lens",
      "kamera arama"
    ]
  },
  {
    "id": "outlook",
    "name": "Microsoft Outlook",
    "category": "communication",
    "description": {
      "tr": "E-posta ve takvim",
      "en": "Email and calendar"
    },
    "icon": "assets/apps/outlook.png",
    "android": "https://play.google.com/store/apps/details?id=com.microsoft.office.outlook",
    "ios": "https://apps.apple.com/us/app/microsoft-outlook/id951937596",
    "windows": "Microsoft.Outlook",
    "macos": {
      "kind": "cask",
      "id": "microsoft-outlook"
    }
  },
  {
    "id": "word",
    "name": "Microsoft Word",
    "category": "productivity",
    "description": {
      "tr": "Belge yazma ve düzenleme",
      "en": "Write and edit documents"
    },
    "icon": "assets/apps/word.png",
    "android": "https://play.google.com/store/apps/details?id=com.microsoft.office.word",
    "ios": "https://apps.apple.com/us/app/microsoft-word/id586447913"
  },
  {
    "id": "excel",
    "name": "Microsoft Excel",
    "category": "productivity",
    "description": {
      "tr": "E-tablolar ve veri analizi",
      "en": "Spreadsheets and data analysis"
    },
    "icon": "assets/apps/excel.png",
    "android": "https://play.google.com/store/apps/details?id=com.microsoft.office.excel",
    "ios": "https://apps.apple.com/us/app/microsoft-excel/id586683407"
  },
  {
    "id": "powerpoint",
    "name": "Microsoft PowerPoint",
    "category": "productivity",
    "description": {
      "tr": "Sunum oluşturma ve düzenleme",
      "en": "Create and edit presentations"
    },
    "icon": "assets/apps/powerpoint.png",
    "android": "https://play.google.com/store/apps/details?id=com.microsoft.office.powerpoint",
    "ios": "https://apps.apple.com/us/app/microsoft-powerpoint/id586449534"
  },
  {
    "id": "onedrive",
    "name": "Microsoft OneDrive",
    "category": "cloud",
    "description": {
      "tr": "Dosya ve fotoğraf yedekleme",
      "en": "File and photo backup"
    },
    "icon": "assets/apps/onedrive.png",
    "android": "https://play.google.com/store/apps/details?id=com.microsoft.skydrive",
    "ios": "https://apps.apple.com/us/app/microsoft-onedrive/id477537958",
    "windows": "Microsoft.OneDrive",
    "macos": {
      "kind": "cask",
      "id": "onedrive"
    }
  },
  {
    "id": "onenote",
    "name": "Microsoft OneNote",
    "category": "productivity",
    "description": {
      "tr": "Dijital not defteri",
      "en": "Digital notebook"
    },
    "icon": "assets/apps/onenote.png",
    "android": "https://play.google.com/store/apps/details?id=com.microsoft.office.onenote",
    "ios": "https://apps.apple.com/us/app/microsoft-onenote/id410395246",
    "aliases": [
      "One Note"
    ],
    "macos": {
      "kind": "cask",
      "id": "microsoft-onenote"
    }
  },
  {
    "id": "microsoft-to-do",
    "name": "Microsoft To Do",
    "category": "productivity",
    "description": {
      "tr": "Görevler ve hatırlatmalar",
      "en": "Tasks and reminders"
    },
    "icon": "assets/apps/microsoft-to-do.png",
    "android": "https://play.google.com/store/apps/details?id=com.microsoft.todos",
    "ios": "https://apps.apple.com/us/app/microsoft-to-do/id1212616790",
    "aliases": [
      "Microsoft ToDo",
      "görev"
    ]
  },
  {
    "id": "microsoft-authenticator",
    "name": "Microsoft Authenticator",
    "category": "security",
    "description": {
      "tr": "İki aşamalı hesap doğrulama",
      "en": "Two-factor account authentication"
    },
    "icon": "assets/apps/microsoft-authenticator.png",
    "android": "https://play.google.com/store/apps/details?id=com.azure.authenticator",
    "ios": "https://apps.apple.com/us/app/microsoft-authenticator/id983156458",
    "aliases": [
      "2FA",
      "doğrulama"
    ]
  },
  {
    "id": "google-authenticator",
    "name": "Google Authenticator",
    "category": "security",
    "description": {
      "tr": "Tek kullanımlık doğrulama kodları",
      "en": "One-time verification codes"
    },
    "icon": "assets/apps/google-authenticator.png",
    "android": "https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2",
    "ios": "https://apps.apple.com/us/app/google-authenticator/id388497605",
    "aliases": [
      "2FA",
      "doğrulama"
    ]
  },
  {
    "id": "2fas",
    "name": "2FAS Auth",
    "category": "security",
    "description": {
      "tr": "İki aşamalı doğrulama kodları",
      "en": "Two-factor authentication codes"
    },
    "icon": "assets/apps/2fas.png",
    "android": "https://play.google.com/store/apps/details?id=com.twofasapp",
    "ios": "https://apps.apple.com/us/app/2fa-authenticator-2fas/id1217793794",
    "aliases": [
      "2FA",
      "doğrulama"
    ]
  },
  {
    "id": "authy",
    "name": "Authy",
    "category": "security",
    "description": {
      "tr": "Hesap doğrulama kodları",
      "en": "Account authentication codes"
    },
    "icon": "assets/apps/authy.png",
    "android": "https://play.google.com/store/apps/details?id=com.authy.authy",
    "ios": "https://apps.apple.com/us/app/twilio-authy/id494168017"
  },
  {
    "id": "aegis",
    "name": "Aegis Authenticator",
    "category": "security",
    "description": {
      "tr": "Açık kaynak doğrulama kodları",
      "en": "Open-source authentication codes"
    },
    "icon": "assets/apps/aegis.png",
    "android": "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis",
    "aliases": [
      "2FA",
      "doğrulama"
    ]
  },
  {
    "id": "bitwarden",
    "name": "Bitwarden",
    "category": "security",
    "description": {
      "tr": "Parola ve geçiş anahtarı kasası",
      "en": "Password and passkey vault"
    },
    "icon": "assets/apps/bitwarden.png",
    "android": "https://play.google.com/store/apps/details?id=com.x8bit.bitwarden",
    "ios": "https://apps.apple.com/us/app/bitwarden-password-manager/id1137397744",
    "windows": "Bitwarden.Bitwarden",
    "macos": {
      "kind": "cask",
      "id": "bitwarden"
    },
    "linux": "com.bitwarden.desktop"
  },
  {
    "id": "1password",
    "name": "1Password",
    "category": "security",
    "description": {
      "tr": "Parola ve hesap güvenliği",
      "en": "Passwords and account security"
    },
    "icon": "assets/apps/1password.png",
    "android": "https://play.google.com/store/apps/details?id=com.onepassword.android",
    "ios": "https://apps.apple.com/us/app/1password-password-manager/id1511601750",
    "windows": "AgileBits.1Password",
    "macos": {
      "kind": "cask",
      "id": "1password"
    },
    "linux": "com.onepassword.OnePassword"
  },
  {
    "id": "proton-pass",
    "name": "Proton Pass",
    "category": "security",
    "description": {
      "tr": "Şifreli parola yöneticisi",
      "en": "Encrypted password manager"
    },
    "icon": "assets/apps/proton-pass.png",
    "android": "https://play.google.com/store/apps/details?id=proton.android.pass",
    "ios": "https://apps.apple.com/us/app/proton-pass-password-manager/id6443490629",
    "aliases": [
      "ProtonPass"
    ],
    "windows": "Proton.ProtonPass",
    "macos": {
      "kind": "cask",
      "id": "proton-pass"
    },
    "linux": "me.proton.Pass"
  },
  {
    "id": "proton-mail",
    "name": "Proton Mail",
    "category": "communication",
    "description": {
      "tr": "Şifreli e-posta",
      "en": "Encrypted email"
    },
    "icon": "assets/apps/proton-mail.png",
    "android": "https://play.google.com/store/apps/details?id=ch.protonmail.android",
    "ios": "https://apps.apple.com/us/app/encrypted-email-proton-mail/id979659905",
    "aliases": [
      "ProtonMail"
    ],
    "windows": "Proton.ProtonMail",
    "macos": {
      "kind": "cask",
      "id": "proton-mail"
    },
    "linux": "me.proton.Mail"
  },
  {
    "id": "proton-calendar",
    "name": "Proton Calendar",
    "category": "productivity",
    "description": {
      "tr": "Gizlilik odaklı takvim",
      "en": "Privacy-focused calendar"
    },
    "icon": "assets/apps/proton-calendar.png",
    "android": "https://play.google.com/store/apps/details?id=me.proton.android.calendar",
    "ios": "https://apps.apple.com/us/app/proton-calendar-secure-events/id1514709943"
  },
  {
    "id": "proton-drive",
    "name": "Proton Drive",
    "category": "cloud",
    "description": {
      "tr": "Şifreli bulut depolama",
      "en": "Encrypted cloud storage"
    },
    "icon": "assets/apps/proton-drive.png",
    "android": "https://play.google.com/store/apps/details?id=me.proton.android.drive",
    "ios": "https://apps.apple.com/us/app/proton-drive-cloud-storage/id1509667851",
    "aliases": [
      "ProtonDrive"
    ],
    "windows": "Proton.ProtonDrive",
    "macos": {
      "kind": "cask",
      "id": "proton-drive"
    }
  },
  {
    "id": "proton-vpn",
    "name": "Proton VPN",
    "category": "security",
    "description": {
      "tr": "Gizlilik odaklı VPN",
      "en": "Privacy-focused VPN"
    },
    "icon": "assets/apps/proton-vpn.png",
    "android": "https://play.google.com/store/apps/details?id=ch.protonvpn.android",
    "ios": "https://apps.apple.com/us/app/proton-vpn-fast-secure/id1437005085",
    "aliases": [
      "ProtonVPN"
    ],
    "windows": "Proton.ProtonVPN",
    "macos": {
      "kind": "cask",
      "id": "protonvpn"
    },
    "linux": "com.protonvpn.www"
  },
  {
    "id": "signal",
    "name": "Signal",
    "category": "communication",
    "description": {
      "tr": "Uçtan uca şifreli mesajlaşma",
      "en": "End-to-end encrypted messaging"
    },
    "icon": "assets/apps/signal.png",
    "android": "https://play.google.com/store/apps/details?id=org.thoughtcrime.securesms",
    "ios": "https://apps.apple.com/us/app/signal-private-messenger/id874139669",
    "windows": "OpenWhisperSystems.Signal",
    "macos": {
      "kind": "cask",
      "id": "signal"
    },
    "linux": "org.signal.Signal"
  },
  {
    "id": "element",
    "name": "Element",
    "category": "communication",
    "description": {
      "tr": "Matrix ile şifreli iletişim",
      "en": "Encrypted communication with Matrix"
    },
    "icon": "assets/apps/element.png",
    "android": "https://play.google.com/store/apps/details?id=io.element.android.x",
    "ios": "https://apps.apple.com/us/app/element-x-secure-chat-call/id1631335820",
    "mobileName": "Element X",
    "windows": "Element.Element",
    "macos": {
      "kind": "cask",
      "id": "element"
    },
    "linux": "im.riot.Riot"
  },
  {
    "id": "viber",
    "name": "Rakuten Viber",
    "category": "communication",
    "description": {
      "tr": "Mesajlaşma ve arama",
      "en": "Messaging and calls"
    },
    "icon": "assets/apps/viber.png",
    "android": "https://play.google.com/store/apps/details?id=com.viber.voip",
    "ios": "https://apps.apple.com/us/app/rakuten-viber-messenger/id382617920",
    "windows": "Rakuten.Viber",
    "macos": {
      "kind": "cask",
      "id": "viber"
    },
    "linux": "com.viber.Viber"
  },
  {
    "id": "dropbox",
    "name": "Dropbox",
    "category": "cloud",
    "description": {
      "tr": "Dosya eşitleme ve paylaşım",
      "en": "File sync and sharing"
    },
    "icon": "assets/apps/dropbox.png",
    "android": "https://play.google.com/store/apps/details?id=com.dropbox.android",
    "ios": "https://apps.apple.com/us/app/dropbox-cloud-storage-backup/id327630330",
    "windows": "Dropbox.Dropbox",
    "macos": {
      "kind": "cask",
      "id": "dropbox"
    },
    "linux": "com.dropbox.Client"
  },
  {
    "id": "mega",
    "name": "MEGA",
    "category": "cloud",
    "description": {
      "tr": "Şifreli dosya depolama",
      "en": "Encrypted file storage"
    },
    "icon": "assets/apps/mega.png",
    "android": "https://play.google.com/store/apps/details?id=mega.privacy.android.app",
    "ios": "https://apps.apple.com/us/app/mega-encrypted-cloud-storage/id706857885",
    "windows": "Mega.MEGASync",
    "macos": {
      "kind": "cask",
      "id": "megasync"
    }
  },
  {
    "id": "pcloud",
    "name": "pCloud",
    "category": "cloud",
    "description": {
      "tr": "Bulut dosyaları ve yedekleme",
      "en": "Cloud files and backup"
    },
    "icon": "assets/apps/pcloud.png",
    "android": "https://play.google.com/store/apps/details?id=com.pcloud.pcloud",
    "ios": "https://apps.apple.com/us/app/pcloud-cloud-storage/id692002098",
    "windows": "pCloudAG.pCloudDrive"
  },
  {
    "id": "nextcloud",
    "name": "Nextcloud",
    "category": "cloud",
    "description": {
      "tr": "Kendi sunucunda dosya eşitleme",
      "en": "File sync with your own server"
    },
    "icon": "assets/apps/nextcloud.png",
    "android": "https://play.google.com/store/apps/details?id=com.nextcloud.client",
    "ios": "https://apps.apple.com/us/app/nextcloud/id1125420102",
    "windows": "Nextcloud.NextcloudDesktop",
    "macos": {
      "kind": "cask",
      "id": "nextcloud"
    },
    "linux": "com.nextcloud.desktopclient.nextcloud"
  },
  {
    "id": "todoist",
    "name": "Todoist",
    "category": "productivity",
    "description": {
      "tr": "Görev ve proje planlama",
      "en": "Task and project planning"
    },
    "icon": "assets/apps/todoist.png",
    "android": "https://play.google.com/store/apps/details?id=com.todoist",
    "ios": "https://apps.apple.com/us/app/todoist-to-do-list-calendar/id572688855",
    "windows": "Doist.Todoist",
    "macos": {
      "kind": "cask",
      "id": "todoist-app"
    },
    "linux": "com.todoist.Todoist"
  },
  {
    "id": "ticktick",
    "name": "TickTick",
    "category": "productivity",
    "description": {
      "tr": "Görev, alışkanlık ve takvim",
      "en": "Tasks, habits and calendar"
    },
    "icon": "assets/apps/ticktick.png",
    "android": "https://play.google.com/store/apps/details?id=com.ticktick.task",
    "ios": "https://apps.apple.com/us/app/ticktick-to-do-list-calendar/id626144601",
    "windows": "Appest.TickTick",
    "macos": {
      "kind": "cask",
      "id": "ticktick"
    },
    "linux": "com.ticktick.TickTick"
  },
  {
    "id": "joplin",
    "name": "Joplin",
    "category": "productivity",
    "description": {
      "tr": "Açık kaynak not defteri",
      "en": "Open-source notebook"
    },
    "icon": "assets/apps/joplin.png",
    "android": "https://play.google.com/store/apps/details?id=net.cozic.joplin",
    "ios": "https://apps.apple.com/us/app/joplin/id1315599797",
    "windows": "Joplin.Joplin",
    "macos": {
      "kind": "cask",
      "id": "joplin"
    },
    "linux": "net.cozic.joplin_desktop"
  },
  {
    "id": "simplenote",
    "name": "Simplenote",
    "category": "productivity",
    "description": {
      "tr": "Sade ve eşitlenen notlar",
      "en": "Simple synced notes"
    },
    "icon": "assets/apps/simplenote.png",
    "android": "https://play.google.com/store/apps/details?id=com.automattic.simplenote",
    "ios": "https://apps.apple.com/us/app/simplenote/id289429962",
    "windows": "Automattic.Simplenote",
    "macos": {
      "kind": "cask",
      "id": "simplenote"
    },
    "linux": "com.simplenote.Simplenote"
  },
  {
    "id": "standard-notes",
    "name": "Standard Notes",
    "category": "productivity",
    "description": {
      "tr": "Şifreli notlar",
      "en": "Encrypted notes"
    },
    "icon": "assets/apps/standard-notes.png",
    "android": "https://play.google.com/store/apps/details?id=com.standardnotes",
    "ios": "https://apps.apple.com/us/app/standard-notes/id1285392450",
    "windows": "StandardNotes.StandardNotes",
    "macos": {
      "kind": "cask",
      "id": "standard-notes"
    },
    "linux": "org.standardnotes.standardnotes"
  },
  {
    "id": "duolingo",
    "name": "Duolingo",
    "category": "education",
    "description": {
      "tr": "Günlük dil öğrenimi",
      "en": "Daily language learning"
    },
    "icon": "assets/apps/duolingo.png",
    "android": "https://play.google.com/store/apps/details?id=com.duolingo",
    "ios": "https://apps.apple.com/us/app/duolingo-learn-languages/id570060128"
  },
  {
    "id": "khan-academy",
    "name": "Khan Academy",
    "category": "education",
    "description": {
      "tr": "Dersler ve alıştırmalar",
      "en": "Lessons and practice"
    },
    "icon": "assets/apps/khan-academy.png",
    "android": "https://play.google.com/store/apps/details?id=org.khanacademy.android",
    "ios": "https://apps.apple.com/us/app/khan-academy/id469863705"
  },
  {
    "id": "ankidroid",
    "name": "AnkiDroid",
    "category": "education",
    "description": {
      "tr": "Aralıklı tekrar kartları",
      "en": "Spaced-repetition flashcards"
    },
    "icon": "assets/apps/ankidroid.png",
    "android": "https://play.google.com/store/apps/details?id=com.ichi2.anki"
  },
  {
    "id": "canva",
    "name": "Canva",
    "category": "design",
    "description": {
      "tr": "Grafik ve sunum tasarımı",
      "en": "Graphic and presentation design"
    },
    "icon": "assets/apps/canva.png",
    "android": "https://play.google.com/store/apps/details?id=com.canva.editor",
    "ios": "https://apps.apple.com/us/app/canva-ai-photo-video-editor/id897446215",
    "windows": "Canva.Canva",
    "macos": {
      "kind": "cask",
      "id": "canva"
    }
  },
  {
    "id": "adobe-acrobat",
    "name": "Adobe Acrobat Reader",
    "category": "productivity",
    "description": {
      "tr": "PDF okuma ve düzenleme",
      "en": "Read and edit PDFs"
    },
    "icon": "assets/apps/adobe-acrobat.png",
    "android": "https://play.google.com/store/apps/details?id=com.adobe.reader",
    "ios": "https://apps.apple.com/us/app/acrobat-reader-pdf-editor/id469337564",
    "aliases": [
      "Acrobat Reader",
      "PDF"
    ],
    "windows": "Adobe.Acrobat.Reader.64-bit",
    "macos": {
      "kind": "cask",
      "id": "adobe-acrobat-reader"
    },
    "mobileName": "Adobe Acrobat",
    "mobileDescription": {
      "tr": "PDF okuma ve düzenleme",
      "en": "Read and edit PDFs"
    }
  },
  {
    "id": "lightroom",
    "name": "Adobe Lightroom",
    "category": "design",
    "description": {
      "tr": "Fotoğraf düzenleme",
      "en": "Photo editing"
    },
    "icon": "assets/apps/lightroom.png",
    "android": "https://play.google.com/store/apps/details?id=com.adobe.lrmobile",
    "ios": "https://apps.apple.com/us/app/lightroom-photo-editor-video/id878783582"
  },
  {
    "id": "snapseed",
    "name": "Snapseed",
    "category": "design",
    "description": {
      "tr": "Fotoğraf düzenleme araçları",
      "en": "Photo editing tools"
    },
    "icon": "assets/apps/snapseed.png",
    "android": "https://play.google.com/store/apps/details?id=com.niksoftware.snapseed",
    "ios": "https://apps.apple.com/us/app/snapseed-photo-editor-camera/id439438619"
  },
  {
    "id": "capcut",
    "name": "CapCut",
    "category": "design",
    "description": {
      "tr": "Video düzenleme",
      "en": "Video editing"
    },
    "icon": "assets/apps/capcut.png",
    "android": "https://play.google.com/store/apps/details?id=com.lemon.lvoverseas",
    "ios": "https://apps.apple.com/us/app/capcut-photo-video-editor/id1500855883",
    "windows": "ByteDance.CapCut",
    "macos": {
      "kind": "cask",
      "id": "capcut"
    }
  },
  {
    "id": "inshot",
    "name": "InShot",
    "category": "design",
    "description": {
      "tr": "Video ve fotoğraf düzenleme",
      "en": "Video and photo editing"
    },
    "icon": "assets/apps/inshot.png",
    "android": "https://play.google.com/store/apps/details?id=com.camerasideas.instashot",
    "ios": "https://apps.apple.com/us/app/inshot-video-editor/id997362197"
  },
  {
    "id": "shazam",
    "name": "Shazam",
    "category": "media",
    "description": {
      "tr": "Çalan şarkıyı bul",
      "en": "Identify songs playing nearby"
    },
    "icon": "assets/apps/shazam.png",
    "android": "https://play.google.com/store/apps/details?id=com.shazam.android",
    "ios": "https://apps.apple.com/us/app/shazam-find-music-concerts/id284993459"
  },
  {
    "id": "soundcloud",
    "name": "SoundCloud",
    "category": "media",
    "description": {
      "tr": "Müzik ve bağımsız sanatçılar",
      "en": "Music and independent artists"
    },
    "icon": "assets/apps/soundcloud.png",
    "android": "https://play.google.com/store/apps/details?id=com.soundcloud.android",
    "ios": "https://apps.apple.com/us/app/soundcloud-discover-new-music/id336353151"
  },
  {
    "id": "twitch",
    "name": "Twitch",
    "category": "media",
    "description": {
      "tr": "Canlı yayınlar ve topluluklar",
      "en": "Live streams and communities"
    },
    "icon": "assets/apps/twitch.png",
    "android": "https://play.google.com/store/apps/details?id=tv.twitch.android.app",
    "ios": "https://apps.apple.com/us/app/twitch-live-streaming/id460177396"
  },
  {
    "id": "pocket-casts",
    "name": "Pocket Casts",
    "category": "media",
    "description": {
      "tr": "Podcast dinleme",
      "en": "Podcast listening"
    },
    "icon": "assets/apps/pocket-casts.png",
    "android": "https://play.google.com/store/apps/details?id=au.com.shiftyjelly.pocketcasts",
    "ios": "https://apps.apple.com/us/app/pocket-casts-podcast-player/id414834813",
    "aliases": [
      "podcast"
    ]
  },
  {
    "id": "audible",
    "name": "Audible",
    "category": "media",
    "description": {
      "tr": "Sesli kitap ve podcast",
      "en": "Audiobooks and podcasts"
    },
    "icon": "assets/apps/audible.png",
    "android": "https://play.google.com/store/apps/details?id=com.audible.application",
    "ios": "https://apps.apple.com/us/app/audible-audiobooks-podcasts/id379693831"
  },
  {
    "id": "kindle",
    "name": "Amazon Kindle",
    "category": "education",
    "description": {
      "tr": "Dijital kitap okuma",
      "en": "Read digital books"
    },
    "icon": "assets/apps/kindle.png",
    "android": "https://play.google.com/store/apps/details?id=com.amazon.kindle",
    "ios": "https://apps.apple.com/us/app/amazon-kindle-reading-app/id302584613",
    "aliases": [
      "e-kitap",
      "ebook"
    ],
    "windows": "Amazon.Kindle"
  },
  {
    "id": "reddit",
    "name": "Reddit",
    "category": "communication",
    "description": {
      "tr": "Topluluklar ve tartışmalar",
      "en": "Communities and discussions"
    },
    "icon": "assets/apps/reddit.png",
    "android": "https://play.google.com/store/apps/details?id=com.reddit.frontpage",
    "ios": "https://apps.apple.com/us/app/reddit/id1064216828"
  },
  {
    "id": "pinterest",
    "name": "Pinterest",
    "category": "design",
    "description": {
      "tr": "Fikir ve görsel koleksiyonları",
      "en": "Ideas and visual collections"
    },
    "icon": "assets/apps/pinterest.png",
    "android": "https://play.google.com/store/apps/details?id=com.pinterest",
    "ios": "https://apps.apple.com/us/app/pinterest/id429047995"
  },
  {
    "id": "instagram",
    "name": "Instagram",
    "category": "communication",
    "description": {
      "tr": "Fotoğraf ve video paylaşımı",
      "en": "Photo and video sharing"
    },
    "icon": "assets/apps/instagram.png",
    "android": "https://play.google.com/store/apps/details?id=com.instagram.android",
    "ios": "https://apps.apple.com/us/app/instagram/id389801252"
  },
  {
    "id": "tiktok",
    "name": "TikTok",
    "category": "media",
    "description": {
      "tr": "Kısa videolar",
      "en": "Short-form videos"
    },
    "icon": "assets/apps/tiktok.png",
    "android": "https://play.google.com/store/apps/details?id=com.zhiliaoapp.musically",
    "ios": "https://apps.apple.com/us/app/tiktok-videos-shop-live/id835599320"
  },
  {
    "id": "ente-auth",
    "name": "Ente Auth",
    "category": "security",
    "description": {
      "tr": "Şifreli doğrulama kodu yedekleri",
      "en": "Encrypted authentication code backups"
    },
    "icon": "assets/apps/ente-auth.png",
    "android": "https://play.google.com/store/apps/details?id=io.ente.auth",
    "ios": "https://apps.apple.com/us/app/ente-auth-2fa-authenticator/id6444121398",
    "aliases": [
      "2FA",
      "doğrulama"
    ],
    "macos": {
      "kind": "cask",
      "id": "ente-auth"
    },
    "linux": "io.ente.auth"
  },
  {
    "id": "jq",
    "name": "jq",
    "category": "developer",
    "description": {
      "tr": "Komut satırında JSON işleme",
      "en": "Command-line JSON processing"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "jq"
    },
    "windows": "jqlang.jq"
  },
  {
    "id": "ripgrep",
    "name": "ripgrep",
    "category": "developer",
    "description": {
      "tr": "Hızlı kaynak kodu arama",
      "en": "Fast recursive source-code search"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "ripgrep"
    },
    "windows": "BurntSushi.ripgrep.MSVC"
  },
  {
    "id": "fzf",
    "name": "fzf",
    "category": "utilities",
    "description": {
      "tr": "Etkileşimli bulanık arama",
      "en": "Interactive fuzzy finder"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "fzf"
    },
    "windows": "junegunn.fzf"
  },
  {
    "id": "fd",
    "name": "fd",
    "category": "utilities",
    "description": {
      "tr": "Hızlı dosya bulma",
      "en": "Fast file finder"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "fd"
    },
    "windows": "sharkdp.fd"
  },
  {
    "id": "bat",
    "name": "bat",
    "category": "developer",
    "description": {
      "tr": "Sözdizimi vurgulu dosya görüntüleme",
      "en": "File viewer with syntax highlighting"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "bat"
    },
    "windows": "sharkdp.bat"
  },
  {
    "id": "neovim",
    "name": "Neovim",
    "category": "developer",
    "description": {
      "tr": "Genişletilebilir terminal metin editörü",
      "en": "Extensible terminal text editor"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "neovim"
    },
    "windows": "Neovim.Neovim"
  },
  {
    "id": "ffmpeg",
    "name": "FFmpeg",
    "category": "media",
    "description": {
      "tr": "Ses ve video dönüştürme araçları",
      "en": "Audio and video processing tools"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "ffmpeg"
    },
    "windows": "Gyan.FFmpeg"
  },
  {
    "id": "rclone",
    "name": "Rclone",
    "category": "cloud",
    "description": {
      "tr": "Bulut depolama eşitleme",
      "en": "Cloud storage synchronization"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "rclone"
    },
    "windows": "Rclone.Rclone"
  },
  {
    "id": "restic",
    "name": "Restic",
    "category": "utilities",
    "description": {
      "tr": "Şifreli dosya yedekleme",
      "en": "Encrypted file backups"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "restic"
    },
    "windows": "restic.restic"
  },
  {
    "id": "starship",
    "name": "Starship",
    "category": "developer",
    "description": {
      "tr": "Özelleştirilebilir terminal istemi",
      "en": "Customizable cross-shell prompt"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "starship"
    },
    "windows": "Starship.Starship"
  },
  {
    "id": "uv",
    "name": "uv",
    "category": "developer",
    "description": {
      "tr": "Python paket ve ortam yönetimi",
      "en": "Python package and environment management"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "uv"
    },
    "windows": "astral-sh.uv"
  },
  {
    "id": "deno",
    "name": "Deno",
    "category": "developer",
    "description": {
      "tr": "JavaScript ve TypeScript çalışma ortamı",
      "en": "JavaScript and TypeScript runtime"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "deno"
    },
    "windows": "DenoLand.Deno"
  },
  {
    "id": "bun",
    "name": "Bun",
    "category": "developer",
    "description": {
      "tr": "JavaScript çalışma ortamı ve paket araçları",
      "en": "JavaScript runtime and package tooling"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "bun"
    },
    "windows": "Oven-sh.Bun"
  },
  {
    "id": "go",
    "name": "Go",
    "category": "developer",
    "description": {
      "tr": "Go programlama dili ve derleyici",
      "en": "Go programming language and compiler"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "go"
    },
    "windows": "GoLang.Go"
  },
  {
    "id": "zoxide",
    "name": "zoxide",
    "category": "utilities",
    "description": {
      "tr": "Akıllı dizin gezinme",
      "en": "Smarter directory navigation"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "zoxide"
    },
    "windows": "ajeetdsouza.zoxide"
  },
  {
    "id": "eza",
    "name": "eza",
    "category": "utilities",
    "description": {
      "tr": "Modern dizin listeleme",
      "en": "Modern directory listing"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "eza"
    },
    "windows": "eza-community.eza"
  },
  {
    "id": "htop",
    "name": "htop",
    "category": "utilities",
    "description": {
      "tr": "Etkileşimli süreç izleyici",
      "en": "Interactive process monitor"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "htop"
    }
  },
  {
    "id": "btop",
    "name": "btop",
    "category": "utilities",
    "description": {
      "tr": "Sistem kaynaklarını izleme",
      "en": "System resource monitor"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "btop"
    }
  },
  {
    "id": "tmux",
    "name": "tmux",
    "category": "developer",
    "description": {
      "tr": "Terminal oturum yönetimi",
      "en": "Terminal session multiplexer"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "tmux"
    }
  },
  {
    "id": "gh",
    "name": "GitHub CLI",
    "category": "developer",
    "description": {
      "tr": "GitHub komut satırı aracı",
      "en": "GitHub command-line interface"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "windows": "GitHub.cli",
    "macos": {
      "kind": "formula",
      "id": "gh"
    }
  },
  {
    "id": "shellcheck",
    "name": "ShellCheck",
    "category": "developer",
    "description": {
      "tr": "Kabuk betiği statik analizi",
      "en": "Static analysis for shell scripts"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "windows": "koalaman.shellcheck",
    "macos": {
      "kind": "formula",
      "id": "shellcheck"
    }
  },
  {
    "id": "lazygit",
    "name": "Lazygit",
    "category": "developer",
    "description": {
      "tr": "Terminalde Git arayüzü",
      "en": "Terminal Git interface"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "windows": "JesseDuffield.lazygit",
    "macos": {
      "kind": "formula",
      "id": "lazygit"
    }
  },
  {
    "id": "yq",
    "name": "yq",
    "category": "developer",
    "description": {
      "tr": "YAML ve yapılandırma dosyalarını işleme",
      "en": "YAML and structured data processing"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "windows": "MikeFarah.yq",
    "macos": {
      "kind": "formula",
      "id": "yq"
    }
  },
  {
    "id": "httpie",
    "name": "HTTPie",
    "category": "developer",
    "description": {
      "tr": "Terminalde HTTP istekleri",
      "en": "Command-line HTTP client"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "httpie"
    }
  },
  {
    "id": "tree",
    "name": "tree",
    "category": "utilities",
    "description": {
      "tr": "Dizin ağacını görüntüleme",
      "en": "Display directory trees"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "tree"
    }
  },
  {
    "id": "watch",
    "name": "watch",
    "category": "utilities",
    "description": {
      "tr": "Komut çıktısını düzenli yenileme",
      "en": "Periodically refresh command output"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "macos": {
      "kind": "formula",
      "id": "watch"
    }
  },
  {
    "id": "just",
    "name": "just",
    "category": "developer",
    "description": {
      "tr": "Proje görevlerini çalıştırma",
      "en": "Project command runner"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "windows": "Casey.Just",
    "macos": {
      "kind": "formula",
      "id": "just"
    }
  },
  {
    "id": "cmake",
    "name": "CMake",
    "category": "developer",
    "description": {
      "tr": "Çapraz platform derleme yapılandırması",
      "en": "Cross-platform build configuration"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "windows": "Kitware.CMake",
    "macos": {
      "kind": "formula",
      "id": "cmake"
    }
  },
  {
    "id": "ninja",
    "name": "Ninja",
    "category": "developer",
    "description": {
      "tr": "Hızlı derleme sistemi",
      "en": "Fast build system"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "windows": "Ninja-build.Ninja",
    "macos": {
      "kind": "formula",
      "id": "ninja"
    }
  },
  {
    "id": "wget",
    "name": "GNU Wget",
    "category": "internet",
    "description": {
      "tr": "Komut satırından dosya indirme",
      "en": "Command-line file downloads"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "windows": "JernejSimoncic.Wget",
    "macos": {
      "kind": "formula",
      "id": "wget"
    }
  },
  {
    "id": "age",
    "name": "age",
    "category": "security",
    "description": {
      "tr": "Dosya şifreleme aracı",
      "en": "File encryption tool"
    },
    "icon": "assets/apps/terminal-tool.svg",
    "windows": "FiloSottile.age",
    "macos": {
      "kind": "formula",
      "id": "age"
    }
  },
  {
    "id": "okular",
    "name": "Okular",
    "category": "productivity",
    "description": {
      "tr": "PDF ve belge görüntüleyici",
      "en": "PDF and document viewer"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.okular"
  },
  {
    "id": "gwenview",
    "name": "Gwenview",
    "category": "media",
    "description": {
      "tr": "Fotoğraf görüntüleyici",
      "en": "Image viewer"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.gwenview"
  },
  {
    "id": "dolphin",
    "name": "Dolphin",
    "category": "utilities",
    "description": {
      "tr": "Dosya yöneticisi",
      "en": "File manager"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.dolphin"
  },
  {
    "id": "kate",
    "name": "Kate",
    "category": "developer",
    "description": {
      "tr": "Gelişmiş metin editörü",
      "en": "Advanced text editor"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kate"
  },
  {
    "id": "kcalc",
    "name": "KCalc",
    "category": "utilities",
    "description": {
      "tr": "Bilimsel hesap makinesi",
      "en": "Scientific calculator"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kcalc"
  },
  {
    "id": "digikam",
    "name": "digiKam",
    "category": "media",
    "description": {
      "tr": "Fotoğraf arşivi yönetimi",
      "en": "Photo library management"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.digikam"
  },
  {
    "id": "kolourpaint",
    "name": "KolourPaint",
    "category": "design",
    "description": {
      "tr": "Basit çizim ve resim düzenleme",
      "en": "Simple painting and image editing"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kolourpaint"
  },
  {
    "id": "kdevelop",
    "name": "KDevelop",
    "category": "developer",
    "description": {
      "tr": "Bütünleşik geliştirme ortamı",
      "en": "Integrated development environment"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kdevelop"
  },
  {
    "id": "kstars",
    "name": "KStars",
    "category": "education",
    "description": {
      "tr": "Astronomi ve gökyüzü gözlemi",
      "en": "Astronomy and sky observation"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kstars"
  },
  {
    "id": "gnome-boxes",
    "name": "GNOME Boxes",
    "category": "utilities",
    "description": {
      "tr": "Sanal makine yönetimi",
      "en": "Virtual machine management"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.Boxes"
  },
  {
    "id": "gnome-calculator",
    "name": "GNOME Calculator",
    "category": "utilities",
    "description": {
      "tr": "Hesap makinesi",
      "en": "Calculator"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.Calculator"
  },
  {
    "id": "gnome-text-editor",
    "name": "GNOME Text Editor",
    "category": "productivity",
    "description": {
      "tr": "Düz metin düzenleme",
      "en": "Plain text editing"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.TextEditor"
  },
  {
    "id": "gnome-maps",
    "name": "GNOME Maps",
    "category": "internet",
    "description": {
      "tr": "Harita ve konum keşfi",
      "en": "Maps and place exploration"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.Maps"
  },
  {
    "id": "gnome-calendar",
    "name": "GNOME Calendar",
    "category": "productivity",
    "description": {
      "tr": "Takvim yönetimi",
      "en": "Calendar management"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.Calendar"
  },
  {
    "id": "gnome-weather",
    "name": "GNOME Weather",
    "category": "utilities",
    "description": {
      "tr": "Hava durumu bilgileri",
      "en": "Weather information"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.Weather"
  },
  {
    "id": "gnome-clocks",
    "name": "GNOME Clocks",
    "category": "utilities",
    "description": {
      "tr": "Saat, alarm ve zamanlayıcı",
      "en": "Clocks, alarms and timers"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.clocks"
  },
  {
    "id": "gnome-connections",
    "name": "GNOME Connections",
    "category": "utilities",
    "description": {
      "tr": "Uzak masaüstü bağlantıları",
      "en": "Remote desktop connections"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.Connections"
  },
  {
    "id": "gnome-characters",
    "name": "GNOME Characters",
    "category": "utilities",
    "description": {
      "tr": "Unicode karakter keşfi",
      "en": "Unicode character browser"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.Characters"
  },
  {
    "id": "gnome-logs",
    "name": "GNOME Logs",
    "category": "utilities",
    "description": {
      "tr": "Sistem günlüklerini görüntüleme",
      "en": "System log viewer"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.Logs"
  },
  {
    "id": "gnome-font-viewer",
    "name": "GNOME Fonts",
    "category": "design",
    "description": {
      "tr": "Yazı tipi önizleme",
      "en": "Font preview"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.font-viewer"
  },
  {
    "id": "gnome-sound-recorder",
    "name": "GNOME Sound Recorder",
    "category": "media",
    "description": {
      "tr": "Ses kaydı",
      "en": "Audio recording"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.SoundRecorder"
  },
  {
    "id": "gnome-builder",
    "name": "GNOME Builder",
    "category": "developer",
    "description": {
      "tr": "GNOME uygulama geliştirme",
      "en": "GNOME application development IDE"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.Builder"
  },
  {
    "id": "gnome-snapshot",
    "name": "Snapshot",
    "category": "media",
    "description": {
      "tr": "Kamera uygulaması",
      "en": "Camera application"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.Snapshot"
  },
  {
    "id": "gnome-decibels",
    "name": "Decibels",
    "category": "media",
    "description": {
      "tr": "Ses dosyası oynatma",
      "en": "Audio file playback"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.Decibels"
  },
  {
    "id": "gnome-papers",
    "name": "Papers",
    "category": "productivity",
    "description": {
      "tr": "Belge görüntüleyici",
      "en": "Document viewer"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.Papers"
  },
  {
    "id": "gnome-totem",
    "name": "GNOME Videos",
    "category": "media",
    "description": {
      "tr": "Video oynatıcı",
      "en": "Video player"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.Totem"
  },
  {
    "id": "gnome-music",
    "name": "GNOME Music",
    "category": "media",
    "description": {
      "tr": "Müzik arşivi ve oynatıcı",
      "en": "Music library and player"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.Music"
  },
  {
    "id": "gnome-fractal",
    "name": "Fractal",
    "category": "communication",
    "description": {
      "tr": "Matrix mesajlaşma istemcisi",
      "en": "Matrix messaging client"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.gnome.Fractal"
  },
  {
    "id": "kcharselect",
    "name": "KCharSelect",
    "category": "utilities",
    "description": {
      "tr": "Karakter seçme aracı",
      "en": "Character selection utility"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kcharselect"
  },
  {
    "id": "kcolorchooser",
    "name": "KColorChooser",
    "category": "design",
    "description": {
      "tr": "Renk seçme aracı",
      "en": "Color selection utility"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kcolorchooser"
  },
  {
    "id": "kgeography",
    "name": "KGeography",
    "category": "education",
    "description": {
      "tr": "Coğrafya öğrenme",
      "en": "Geography learning"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kgeography"
  },
  {
    "id": "kbruch",
    "name": "KBruch",
    "category": "education",
    "description": {
      "tr": "Kesirlerle matematik alıştırmaları",
      "en": "Fraction arithmetic practice"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kbruch"
  },
  {
    "id": "kiten",
    "name": "Kiten",
    "category": "education",
    "description": {
      "tr": "Japonca sözlük ve öğrenme",
      "en": "Japanese dictionary and learning"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kiten"
  },
  {
    "id": "ktouch",
    "name": "KTouch",
    "category": "education",
    "description": {
      "tr": "Klavye yazma eğitimi",
      "en": "Touch typing practice"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.ktouch"
  },
  {
    "id": "kalzium",
    "name": "Kalzium",
    "category": "education",
    "description": {
      "tr": "Periyodik tablo ve kimya",
      "en": "Periodic table and chemistry"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kalzium"
  },
  {
    "id": "kmahjongg",
    "name": "KMahjongg",
    "category": "gaming",
    "description": {
      "tr": "Mahjong taş eşleştirme",
      "en": "Mahjong tile matching"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kmahjongg"
  },
  {
    "id": "kpat",
    "name": "KPatience",
    "category": "gaming",
    "description": {
      "tr": "Tek kişilik kart oyunları",
      "en": "Solitaire card games"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kpat"
  },
  {
    "id": "ksudoku",
    "name": "KSudoku",
    "category": "gaming",
    "description": {
      "tr": "Sudoku bulmacaları",
      "en": "Sudoku puzzles"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.ksudoku"
  },
  {
    "id": "kmines",
    "name": "KMines",
    "category": "gaming",
    "description": {
      "tr": "Mayın tarlası oyunu",
      "en": "Minesweeper game"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kmines"
  },
  {
    "id": "kblocks",
    "name": "KBlocks",
    "category": "gaming",
    "description": {
      "tr": "Düşen blok bulmacası",
      "en": "Falling block puzzle"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kblocks"
  },
  {
    "id": "kolf",
    "name": "Kolf",
    "category": "gaming",
    "description": {
      "tr": "Minyatür golf oyunu",
      "en": "Miniature golf game"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kolf"
  },
  {
    "id": "kshisen",
    "name": "KShisen",
    "category": "gaming",
    "description": {
      "tr": "Taş eşleştirme bulmacası",
      "en": "Tile matching puzzle"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kshisen"
  },
  {
    "id": "kigo",
    "name": "Kigo",
    "category": "gaming",
    "description": {
      "tr": "Go strateji oyunu",
      "en": "Go board game"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kigo"
  },
  {
    "id": "kfourinline",
    "name": "KFourInLine",
    "category": "gaming",
    "description": {
      "tr": "Dört taş sıralama oyunu",
      "en": "Four-in-a-row game"
    },
    "icon": "assets/apps/desktop-tool.svg",
    "linux": "org.kde.kfourinline"
  }
];
