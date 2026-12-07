export const en = {
  meta: {
    title: "yurami.dev — Yuriy Kazak · Computer Engineer",
    description: "CV of Yuriy Kazak (@yurami) — Computer Engineer focused on low-level systems, C/C++, C#/.NET, and Linux infrastructure.",
  },
  ui: {
    binaryName: "yurami.elf",
    arch: "x86_64-linux-gnu",
    downloadPdf: "CV.pdf",
    comingSoonLang: "Translation in progress (showing EN fallback)",
    footerLeft: "ELF 64-bit LSB executable · zero-framework · static",
    footerRight: "self-hosted on bare-metal Linux",
    experienceTitle: "Experience",
    projectsTitle: "Projects",
    educationTitle: "Education",
    languagesTitle: "Languages",
    repoLink: "github ↗",
  },
  sections: {
    text: {
      name: ".text",
      flags: "r-xp",
      title: "Profile",
    },
    rodata: {
      name: ".rodata",
      flags: "r--p",
      title: "Experience & Projects",
    },
    data: {
      name: ".data",
      flags: "rw-p",
      title: "Skills, Education & Languages",
    },
    symtab: {
      name: ".symtab",
      flags: "r--p",
      title: "Contact & Links",
    },
  },
  profile: {
    name: "Yuriy Kazak",
    handle: "yurami",
    role: "Computer Engineer",
    location: "Barcelona, Spain",
    summary:
      "International Computer Engineering student focused on low-level development, systems programming, graphics engines, and Linux infrastructure. Experienced in building and maintaining commercial desktop software (C# / .NET / Avalonia UI), high-performance simulation engines, and bare-metal Linux servers.",
    tags: ["C / C++", "C# / .NET", "Linux", "OpenGL / Graphics", "Systems Programming"],
  },
  experience: [
    {
      period: "2025 — Present",
      role: "Freelance Software Developer · VehicleService",
      company: "Private Client · Closed-Source (by client request)",
      summary:
        "Designed, developed, and actively maintain a custom 1C-like desktop ERP/management application for structured business data storage, Excel import, and automated Word & Excel document/report generation, with unit tests and ongoing technical enhancements.",
      stack: ["C#", ".NET 8", "Avalonia UI", "Word / Excel Reporting", "Unit Testing"],
    },
  ],
  projects: [
    {
      id: "logica-simulator",
      name: "LogicaSimulator",
      kind: "Digital Logic / Engine",
      year: "2026",
      summary:
        "High-performance digital logic and IC simulator (74LS, Memory, PLD) compiling circuits into flat typed arrays (Uint8Array / Int32Array) with an event-driven dirty-net relaxation engine running from 1 Hz up to 1 MHz, Hex Editor, and viewport frustum culling.",
      stack: ["TypeScript", "Typed Arrays", "React-Konva", "Digital Logic"],
      link: "https://github.com/Mi1ax/LogicaSimulator",
    },
    {
      id: "voxel-engine",
      name: "VoxelEngine",
      kind: "C++ / 3D Graphics",
      year: "2022",
      summary:
        "Custom 3D engine and scene editor (VEngineEditor) written in C++ with an OpenGL renderer, custom GLSL vertex/fragment shaders, scene management, and ImGui editor panels.",
      stack: ["C++", "OpenGL", "GLSL", "ImGui"],
      link: "",
    },
    {
      id: "drawer-watcher",
      name: "DrawerWatcher",
      kind: "Diploma Project / Networking",
      year: "2023 — 2025",
      summary:
        "Diploma thesis project for Moscow College: multithreaded client/server application built on a custom C#/.NET engine (CouscousEngine) with dedicated networking threads, unsafe memory blocks, Raylib rendering, and ImGui.NET UI.",
      stack: ["C#", ".NET", "Raylib", "ImGui.NET", "RiptideNetworking"],
      link: "https://github.com/Mi1ax/DrawerWatcher",
    },
    {
      id: "homelab",
      name: "Bare-Metal Home Server",
      kind: "Infrastructure / Linux",
      year: "2026",
      summary:
        "24/7 personal Debian Linux server with UFW + Tailscale zero-trust networking, Cloudflare Tunnel, FastAPI dashboard, two-way CalDAV sync, systemd thermal guard, and a stdlib-only Telegram monitoring bot.",
      stack: ["Debian", "Docker", "Tailscale", "FastAPI", "CalDAV", "systemd"],
      link: "",
    },
    {
      id: "quickshell-desktop",
      name: "Hyprland & Quickshell Desktop",
      kind: "Linux Desktop / QML",
      year: "2026",
      summary:
        "Custom zero-overhead Wayland desktop environment built on Arch Linux with Hyprland (Lua) and Quickshell (QML), reading /proc and /sys directly without polling subprocesses and using lazy-loaded UI modals.",
      stack: ["Arch Linux", "Hyprland", "Lua", "QML", "/proc & /sys"],
      link: "",
    },
  ],
  skills: [
    {
      group: "Languages",
      items: ["C", "C++", "C#", "TypeScript", "Python", "Bash / Zsh", "Lua", "QML", "GLSL", "SQL"],
    },
    {
      group: "Systems & Graphics",
      items: ["Linux (Arch, Debian)", ".NET 8 / Avalonia UI", "OpenGL / Raylib", "ImGui", "systemd", "GCC / Make", "Wayland / Hyprland"],
    },
    {
      group: "Infrastructure & Tools",
      items: ["Docker Compose", "Tailscale VPN", "Cloudflare Tunnel", "UFW / SSH", "Nginx", "CalDAV", "Git"],
    },
  ],
  education: [
    {
      period: "2025 — Present",
      institution: "La Salle — Universitat Ramon Llull",
      degree: "B.Sc. in International Computer Engineering",
      location: "Barcelona, Spain",
    },
    {
      period: "2019 — 2023",
      institution: "College of Informatics and Programming (Financial University)",
      degree: "Programming in Computer Systems (Technician Programmer)",
      location: "Moscow, Russia",
    },
  ],
  languages: [
    { name: "Russian", level: "Native" },
    { name: "English", level: "B2" },
    { name: "Spanish", level: "A2 / B1" },
  ],
  contacts: [
    { symbol: "WEB_URL", label: "Website", value: "yurami.dev", href: "https://yurami.dev" },
    { symbol: "GITHUB", label: "GitHub", value: "github.com/Mi1ax", href: "https://github.com/Mi1ax" },
    { symbol: "LOCATION", label: "Location", value: "Barcelona, Spain", href: "" },
  ],
};
