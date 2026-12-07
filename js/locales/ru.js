export const ru = {
  meta: {
    title: "yurami.dev — Юрий Казак · Компьютерный инженер",
    description: "Резюме Юрия Казака (@yurami) — Computer Engineer: низкоуровневая разработка, C/C++, C#/.NET и инфраструктура Linux.",
  },
  ui: {
    binaryName: "yurami.elf",
    arch: "x86_64-linux-gnu",
    downloadPdf: "CV.pdf",
    comingSoonLang: "Перевод в процессе (показана английская версия)",
    footerLeft: "ELF 64-bit LSB executable · без фреймворков · статика",
    footerRight: "хостится на собственном bare-metal Linux-сервере",
    experienceTitle: "Опыт работы",
    projectsTitle: "Проекты",
    educationTitle: "Образование",
    languagesTitle: "Языки",
    repoLink: "github ↗",
  },
  sections: {
    text: {
      name: ".text",
      flags: "r-xp",
      title: "Профиль",
    },
    rodata: {
      name: ".rodata",
      flags: "r--p",
      title: "Опыт работы и проекты",
    },
    data: {
      name: ".data",
      flags: "rw-p",
      title: "Навыки, образование и языки",
    },
    symtab: {
      name: ".symtab",
      flags: "r--p",
      title: "Контакты и ссылки",
    },
  },
  profile: {
    name: "Юрий Казак",
    handle: "yurami",
    role: "Компьютерный инженер",
    location: "Барселона, Испания",
    summary:
      "Студент программы International Computer Engineering с фокусом на низкоуровневую и системную разработку, графические движки и инфраструктуру Linux. Есть опыт разработки и поддержки коммерческого десктопного ПО (C# / .NET / Avalonia UI), высокопроизводительных симуляторов и собственных Linux-серверов.",
    tags: ["C / C++", "C# / .NET", "Linux", "OpenGL / Графика", "Системное программирование"],
  },
  experience: [
    {
      period: "2025 — н.в.",
      role: "Фриланс-разработчик · VehicleService",
      company: "Частный заказчик · Закрытый исходный код (по требованию заказчика)",
      summary:
        "Спроектировал, разработал и поддерживаю кастомное десктопное приложение (аналог 1С) для структурированного хранения данных, импорта из Excel и автоматического формирования документов и отчётов в Word и Excel. Пишу unit-тесты и выполняю регулярные технические доработки.",
      stack: ["C#", ".NET 8", "Avalonia UI", "Отчёты Word / Excel", "Unit-тесты"],
    },
  ],
  projects: [
    {
      id: "logica-simulator",
      name: "LogicaSimulator",
      kind: "Цифровая логика / Движок",
      year: "2026",
      summary:
        "Высокопроизводительный симулятор цифровых схем и микросхем (74LS, память, PLD) с компиляцией цепей в плоские типизированные массивы (Uint8Array / Int32Array), event-driven движком от 1 Гц до 1 МГц, Hex-редактором и frustum culling.",
      stack: ["TypeScript", "Typed Arrays", "React-Konva", "Цифровая логика"],
      link: "https://github.com/Mi1ax/LogicaSimulator",
    },
    {
      id: "voxel-engine",
      name: "VoxelEngine",
      kind: "C++ / 3D-графика",
      year: "2022",
      summary:
        "Собственный 3D-движок и редактор сцен (VEngineEditor) на C++ с OpenGL-рендерером, кастомными GLSL-шейдерами (vertex/fragment), системой сцен и панелями интерфейса на ImGui.",
      stack: ["C++", "OpenGL", "GLSL", "ImGui"],
      link: "",
    },
    {
      id: "drawer-watcher",
      name: "DrawerWatcher",
      kind: "Курсовая работа / Сети",
      year: "2023 — 2025",
      summary:
        "Курсовой проект в колледже: многопоточное клиент-серверное приложение на собственном движке на C#/.NET (CouscousEngine) с выделенными сетевыми потоками, unsafe-блоками памяти, рендерингом на Raylib и интерфейсом ImGui.NET.",
      stack: ["C#", ".NET", "Raylib", "ImGui.NET", "RiptideNetworking"],
      link: "https://github.com/Mi1ax/DrawerWatcher",
    },
    {
      id: "homelab",
      name: "Домашний Bare-Metal сервер",
      kind: "Инфраструктура / Linux",
      year: "2026",
      summary:
        "Персональный Linux-сервер 24/7 на Debian с zero-trust сетью (UFW + Tailscale), Cloudflare Tunnel, веб-дашбордом на FastAPI, двусторонней синхронизацией CalDAV, systemd-защитой от перегрева и Telegram-ботом мониторинга на чистой стандартной библиотеке Python.",
      stack: ["Debian", "Docker", "Tailscale", "FastAPI", "CalDAV", "systemd"],
      link: "",
    },
    {
      id: "quickshell-desktop",
      name: "Рабочее окружение Hyprland & Quickshell",
      kind: "Linux Desktop / QML",
      year: "2026",
      summary:
        "Кастомная Wayland-оболочка с нулевым оверхедом на Arch Linux (Hyprland на Lua + Quickshell на QML): прямое чтение /proc и /sys без периодического спавна подпроцессов и ленивая подгрузка модальных окон.",
      stack: ["Arch Linux", "Hyprland", "Lua", "QML", "/proc & /sys"],
      link: "",
    },
  ],
  skills: [
    {
      group: "Языки",
      items: ["C", "C++", "C#", "TypeScript", "Python", "Bash / Zsh", "Lua", "QML", "GLSL", "SQL"],
    },
    {
      group: "Системы и графика",
      items: ["Linux (Arch, Debian)", ".NET 8 / Avalonia UI", "OpenGL / Raylib", "ImGui", "systemd", "GCC / Make", "Wayland / Hyprland"],
    },
    {
      group: "Инфраструктура и инструменты",
      items: ["Docker Compose", "Tailscale VPN", "Cloudflare Tunnel", "UFW / SSH", "Nginx", "CalDAV", "Git"],
    },
  ],
  education: [
    {
      period: "2025 — н.в.",
      institution: "La Salle — Universitat Ramon Llull",
      degree: "Бакалавриат: International Computer Engineering",
      location: "Барселона, Испания",
    },
    {
      period: "2019 — 2023",
      institution: "Колледж информатики и программирования (Финансовый университет при Правительстве РФ)",
      degree: "Программирование в компьютерных системах (Техник-программист)",
      location: "Москва, Россия",
    },
  ],
  languages: [
    { name: "Русский", level: "Родной" },
    { name: "Английский", level: "B2" },
    { name: "Испанский", level: "A2 / B1" },
  ],
  contacts: [
    { symbol: "WEB_URL", label: "Сайт", value: "yurami.dev", href: "https://yurami.dev" },
    { symbol: "GITHUB", label: "GitHub", value: "github.com/Mi1ax", href: "https://github.com/Mi1ax" },
    { symbol: "LOCATION", label: "Локация", value: "Барселона, Испания", href: "" },
  ],
};
