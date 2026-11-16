// Package IDs and mobile store links are maintained explicitly.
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
    "ios": "https://apps.apple.com/us/app/google-chrome/id535886823"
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
    "ios": "https://apps.apple.com/us/app/anydesk-remote-desktop/id1176131273"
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
  }
];
