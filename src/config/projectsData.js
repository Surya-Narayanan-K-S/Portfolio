export const CASE_TABS = [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "Problem" },
    { id: "solution", label: "Solution" },
    { id: "features", label: "Key Features" },
    { id: "architecture", label: "Architecture" },
    { id: "stack", label: "Tech Stack" },
    { id: "challenges", label: "Challenges" },
    { id: "results", label: "Results" },
];
export const PROJECTS = [
    {
        id: "attenix",
        number: "P01",
        name: "ATTENIX",
        wordmark: { plain: "ATTEN", accent: "IX", figure: "orbit" },
        status: "built",
        about: "Smart academic attendance management platform at ETA HELIX",
        subtitle: "Every Presence. Connected.",
        description: "A centralized digital attendance management platform developed at ETA HELIX in collaboration with Nithin Annamalai R, bringing period-wise tracking, analytics, and role-based dashboards to educational institutions.",
        metadata: [
            { icon: "calendar", value: "2026", label: "Year" },
            { icon: "globe", value: "Web", label: "Platform" },
            { icon: "people", value: "3 Roles", label: "Users" },
        ],
        technologyStack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "REST APIs"],
        features: ["Period-wise attendance", "Role-based dashboards", "Interactive analytics", "Centralized academic data", "Responsive UI"],
        mockupAssets: { screens: "attenix", note: "Screens designed from ATTENIX's platform workflows" },
        caseStudySections: {
            overview: {
                heading: "Project Overview",
                text: "ATTENIX modernizes traditional academic attendance management by giving educational institutions one centralized, intuitive platform. Developed under ETA HELIX, it simplifies administrative workflows while improving accuracy and transparency for students, faculty, and administrators.",
                cards: [
                    { icon: "people", title: "3 dashboards", text: "Dedicated views for students, faculty members, and institutional administrators" },
                    { icon: "calendar", title: "Period & subject", text: "Granular period-wise and subject-wise attendance management" },
                    { icon: "chart", title: "Live analytics", text: "Interactive attendance reporting and percentage tracking" },
                ],
            },
            problem: {
                heading: "The Problem",
                text: "Traditional attendance registers and disconnected spreadsheets slow down faculty, obscure real-time attendance standing for students, and create manual overhead for administrators.",
                cards: [
                    { icon: "clock", title: "Manual overhead", text: "Paper registers and fragmented sheets take time to reconcile" },
                    { icon: "eye", title: "Low visibility", text: "Students and admins lack real-time, subject-wise clarity" },
                    { icon: "shield", title: "Access gaps", text: "No unified role-based control across campus stakeholders" },
                ],
            },
            solution: {
                heading: "The Solution",
                text: "A unified digital infrastructure that connects every classroom session to live institutional analytics.",
                kind: "flow",
                cards: [
                    { icon: "shield", title: "Authenticate", text: "Role-based sign-in for student, faculty, and admin" },
                    { icon: "check", title: "Record", text: "Period-wise and subject-wise marking" },
                    { icon: "database", title: "Centralize", text: "Unified academic data store" },
                    { icon: "chart", title: "Analyze", text: "Interactive reports and attendance insights" },
                ],
            },
            features: {
                heading: "Key Features",
                text: "Built to simplify daily classroom operations while keeping academic data accurate and accessible.",
                cards: [
                    { icon: "calendar", title: "Period-wise tracking", text: "Mark and review attendance by individual period and subject" },
                    { icon: "people", title: "Dedicated dashboards", text: "Tailored interfaces for students, faculty, and administrators" },
                    { icon: "chart", title: "Attendance analytics", text: "Interactive charts and exportable institutional reports" },
                    { icon: "shield", title: "Role-based access", text: "Scoped permissions for every institutional role" },
                    { icon: "database", title: "Centralized data", text: "Single source of truth for academic records" },
                    { icon: "brush", title: "Modern UI/UX", text: "Responsive experience across desktop and mobile" },
                ],
            },
            architecture: {
                heading: "Architecture",
                text: "A responsive web frontend paired with a structured API layer and role-based access control for institutional data.",
                kind: "flow",
                cards: [
                    { icon: "globe", title: "Web client", text: "React, TypeScript, Tailwind CSS" },
                    { icon: "shield", title: "Access control", text: "Role-based permissions" },
                    { icon: "server", title: "API layer", text: "Node.js, Express, REST" },
                    { icon: "database", title: "Academic store", text: "Centralized attendance records" },
                ],
            },
            stack: {
                heading: "Tech Stack",
                text: "Modern full-stack web technologies focused on clarity, speed, and maintainability.",
                kind: "stack",
                cards: [
                    { icon: "globe", title: "Frontend", text: "React, TypeScript, Tailwind CSS" },
                    { icon: "server", title: "Backend", text: "Node.js, Express.js, REST APIs" },
                    { icon: "brush", title: "Design", text: "UI/UX & Product Design in Figma" },
                    { icon: "people", title: "Team", text: "Surya Narayanan K S & Nithin Annamalai R (ETA HELIX)" },
                ],
            },
            challenges: {
                heading: "Challenges",
                text: "Key engineering and product questions addressed during development.",
                cards: [
                    { icon: "people", title: "Three distinct workflows", text: "Designing one coherent system that serves students, faculty, and admins without clutter" },
                    { icon: "calendar", title: "Period-level accuracy", text: "Modeling schedules, subjects, and attendance states cleanly" },
                    { icon: "brush", title: "Fast daily use", text: "Keeping faculty attendance marking quick enough for a live classroom" },
                ],
            },
            results: {
                heading: "Results",
                text: "Introduced under ETA HELIX as a modern EdTech attendance platform connecting students, faculty, and administrators.",
                cards: [
                    { icon: "check", title: "Platform built", text: "End-to-end attendance workflows and role-based dashboards" },
                    { icon: "spark", title: "ETA HELIX", text: "Flagship EdTech product developed with Nithin Annamalai R" },
                ],
            },
        },
    },
    {
        id: "v2v-connect",
        number: "P02",
        name: "V2V Connect",
        wordmark: { plain: "V2V ", accent: "Connect", figure: "pulse" },
        status: "built",
        about: "Intelligent vehicle-to-vehicle communication prototype (L&T TECHgium Top 200)",
        subtitle: "L&T TECHgium® 10th Edition · Top 200 Across India",
        description: "An intelligent vehicle-to-vehicle communication hardware and software prototype built to enhance collision prevention and operational safety in challenging environments. Shortlisted among the Top 200 teams across India for the Virtual PoC Round.",
        metadata: [
            { icon: "calendar", value: "2026", label: "Year" },
            { icon: "bolt", value: "IoT / Hardware", label: "Domain" },
            { icon: "flag", value: "Top 200", label: "TECHgium India" },
        ],
        technologyStack: ["Embedded Systems", "IoT", "Python", "V2V Communication", "Hardware Prototype", "Sensor Integration"],
        features: ["Real-time V2V alerts", "Collision prevention", "Hardware prototype", "Challenging environment safety", "PoC validation"],
        mockupAssets: { screens: "v2v-connect", note: "Telemetry & safety views representing the V2V Connect system" },
        caseStudySections: {
            overview: {
                heading: "Project Overview",
                text: "V2V Connect is an intelligent vehicle-to-vehicle communication system developed at Sri Ramakrishna Engineering College (Department of EEE), mentored by Dr. Balamurugan Kaliappan. From abstract submission to a working hardware prototype presented to juries, the project earned a Top 200 spot across India in L&T TECHgium 10th Edition.",
                cards: [
                    { icon: "flag", title: "Top 200 in India", text: "Shortlisted for the Virtual Proof of Concept (PoC) Round of L&T TECHgium 10th Edition" },
                    { icon: "bolt", title: "Hardware + Software", text: "Working V2V communication prototype demonstrated to technical juries" },
                    { icon: "shield", title: "Collision prevention", text: "Focused on operational safety in low-visibility and challenging environments" },
                ],
            },
            problem: {
                heading: "The Problem",
                text: "In blind spots, fog, sharp turns, or industrial/challenging terrain, line-of-sight sensors alone can miss approaching vehicles until it is too late.",
                cards: [
                    { icon: "eye", title: "Limited line of sight", text: "Obstacles and weather reduce optical and visual awareness" },
                    { icon: "clock", title: "Late reaction window", text: "Drivers need early warnings before hazards enter visual range" },
                    { icon: "pin", title: "Challenging terrain", text: "Operational safety requires direct vehicle-to-vehicle coordination" },
                ],
            },
            solution: {
                heading: "The Solution",
                text: "Direct vehicle-to-vehicle telemetry exchange that detects proximity and broadcasts collision-prevention alerts in real time.",
                kind: "flow",
                cards: [
                    { icon: "bolt", title: "Sense", text: "Capture vehicle state and proximity" },
                    { icon: "route", title: "Transmit", text: "Wireless V2V packet exchange" },
                    { icon: "spark", title: "Evaluate", text: "Assess collision risk" },
                    { icon: "bell", title: "Alert", text: "Trigger early safety warning" },
                ],
            },
            features: {
                heading: "Key Features",
                text: "Engineered from concept through hardware integration and software implementation.",
                cards: [
                    { icon: "bolt", title: "V2V communication", text: "Direct wireless link between nearby vehicles" },
                    { icon: "shield", title: "Collision prevention", text: "Early hazard detection and warning triggers" },
                    { icon: "pin", title: "All-environment safety", text: "Designed for challenging visibility and operational conditions" },
                    { icon: "check", title: "Working prototype", text: "Validated hardware PoC presented before L&T TECHgium juries" },
                ],
            },
            architecture: {
                heading: "Architecture",
                text: "Embedded sensor nodes and wireless transceivers paired with software logic for real-time hazard evaluation.",
                kind: "flow",
                cards: [
                    { icon: "box", title: "Embedded node", text: "On-board sensors & microcontroller" },
                    { icon: "route", title: "V2V link", text: "Low-latency wireless channel" },
                    { icon: "code", title: "Safety logic", text: "Risk evaluation & alert rules" },
                    { icon: "bell", title: "Driver alert", text: "Immediate warning output" },
                ],
            },
            stack: {
                heading: "Tech Stack",
                text: "Embedded hardware integration combined with software telemetry and engineering mentorship.",
                kind: "stack",
                cards: [
                    { icon: "bolt", title: "Hardware", text: "Embedded Systems, IoT modules, V2V transceivers" },
                    { icon: "code", title: "Software", text: "Embedded firmware & Python tooling" },
                    { icon: "people", title: "Mentorship", text: "Dr. Balamurugan Kaliappan & Dept. of EEE, SREC" },
                    { icon: "flag", title: "Recognition", text: "L&T Technology Services (LTTS) TECHgium 10th Edition" },
                ],
            },
            challenges: {
                heading: "Challenges",
                text: "Turning an abstract into a jury-tested hardware prototype.",
                cards: [
                    { icon: "bolt", title: "Hardware integration", text: "Reliable wireless communication and power stability on physical prototypes" },
                    { icon: "clock", title: "Real-time latency", text: "Keeping alert turnaround fast enough for moving vehicles" },
                    { icon: "check", title: "PoC readiness", text: "Moving from Abstract Submission to Technical Presentation and Virtual PoC" },
                ],
            },
            results: {
                heading: "Results",
                text: "Selected from the Abstract Submission Round through the Technical Presentation Round into the Top 200 shortlisted teams across India for the Virtual PoC Round.",
                cards: [
                    { icon: "flag", title: "Top 200 Nationally", text: "Shortlisted across India in L&T TECHgium 10th Edition" },
                    { icon: "check", title: "Working PoC", text: "Hardware prototype demonstrated successfully to LTTS juries" },
                ],
            },
        },
    },
    {
        id: "beatflow",
        number: "P03",
        name: "Beatflow",
        wordmark: { plain: "Beat", accent: "flow", figure: "facets" },
        status: "built",
        about: "Feature-packed Android music app with Apple-inspired Liquid Glass UI",
        subtitle: "Open-Source Android Music Experience",
        description: "An ad-free Android music player built with Kotlin and Jetpack Compose, featuring an Apple-inspired Liquid Glass UI, real-time synchronized karaoke lyrics, offline downloads, Material You theming, ShazamKit recognition, and Audio DSP.",
        metadata: [
            { icon: "calendar", value: "2026", label: "Year" },
            { icon: "phone", value: "Android", label: "Platform" },
            { icon: "people", value: "5 Devs", label: "Team" },
        ],
        demoUrl: "https://lnkd.in/gyWsRvx6",
        technologyStack: ["Kotlin", "Jetpack Compose", "Android", "Material You", "ShazamKit", "Audio DSP"],
        features: ["Liquid Glass UI", "Synchronized karaoke lyrics", "Offline downloads", "Material You theming", "ShazamKit recognition", "Audio DSP & equalizer"],
        mockupAssets: { screens: "beatflow", note: "Screens inspired by Beatflow's Liquid Glass Android experience" },
        caseStudySections: {
            overview: {
                heading: "Project Overview",
                text: "Beatflow is a feature-packed Android music application built collaboratively with Nithin Annamalai R, Ranjithkumar R, Vaibhavi M, and Prithika D R. It combines ad-free streaming with a translucent Liquid Glass UI and deep audio features.",
                cards: [
                    { icon: "brush", title: "Liquid Glass UI", text: "Apple-inspired translucent surfaces paired with Material You dynamic theming" },
                    { icon: "spark", title: "Karaoke lyrics", text: "Real-time synchronized lyrics with karaoke-style playback" },
                    { icon: "bolt", title: "Audio DSP", text: "Built-in equalizer, offline downloads, and ShazamKit recognition" },
                ],
            },
            problem: {
                heading: "The Problem",
                text: "Many mobile music apps lock ad-free playback, offline downloads, or synchronized lyrics behind subscriptions while offering cluttered interfaces.",
                cards: [
                    { icon: "shield", title: "Ad interruptions", text: "Frequent ads break listening flow" },
                    { icon: "brush", title: "Flat interfaces", text: "Few Android players blend fluid glass aesthetics with Material You" },
                    { icon: "bolt", title: "Missing audio tools", text: "Equalizers, recognition, and offline playback are often split across apps" },
                ],
            },
            solution: {
                heading: "The Solution",
                text: "One cohesive Android player built with Jetpack Compose that unites streaming, offline caching, lyrics, recognition, and DSP.",
                kind: "flow",
                cards: [
                    { icon: "spark", title: "Discover", text: "Stream ad-free or identify tracks via ShazamKit" },
                    { icon: "brush", title: "Immerse", text: "Liquid Glass UI & Artist Canvas animations" },
                    { icon: "chat", title: "Sing along", text: "Real-time synchronized karaoke lyrics" },
                    { icon: "upload", title: "Take offline", text: "Local downloads & custom DSP equalizer" },
                ],
            },
            features: {
                heading: "Key Features",
                text: "Built for music lovers who want visual polish and audio control.",
                cards: [
                    { icon: "check", title: "Ad-free streaming", text: "Uninterrupted music playback" },
                    { icon: "chat", title: "Synchronized lyrics", text: "Real-time karaoke-style lyric highlighting" },
                    { icon: "brush", title: "Liquid Glass + Material You", text: "Translucent surfaces with dynamic wallpaper-matched colors" },
                    { icon: "upload", title: "Offline downloads", text: "Save tracks locally for playback anywhere" },
                    { icon: "spark", title: "ShazamKit recognition", text: "Identify songs playing around you" },
                    { icon: "bolt", title: "Audio DSP & Canvas", text: "Custom equalizer and Artist Canvas live animations" },
                ],
            },
            architecture: {
                heading: "Architecture",
                text: "Modern Kotlin and Jetpack Compose UI layered over Android audio playback, DSP processing, and local storage.",
                kind: "flow",
                cards: [
                    { icon: "phone", title: "Compose UI", text: "Liquid Glass & Material You" },
                    { icon: "bolt", title: "Audio engine", text: "Streaming, DSP & equalizer" },
                    { icon: "spark", title: "Recognition", text: "ShazamKit & synced lyrics" },
                    { icon: "database", title: "Offline cache", text: "Local track storage" },
                ],
            },
            stack: {
                heading: "Tech Stack",
                text: "Native Android stack with modern declarative UI and audio tooling.",
                kind: "stack",
                cards: [
                    { icon: "phone", title: "Android", text: "Kotlin, Jetpack Compose, Material You" },
                    { icon: "bolt", title: "Audio", text: "Audio DSP, Equalizer, Offline caching" },
                    { icon: "spark", title: "Integrations", text: "ShazamKit, Synced Lyrics, Artist Canvas" },
                    { icon: "people", title: "Collaborators", text: "Surya Narayanan K S, Nithin Annamalai R, Ranjithkumar R, Vaibhavi M, Prithika D R" },
                ],
            },
            challenges: {
                heading: "Challenges",
                text: "Balancing rich visual effects with smooth 60fps audio playback.",
                cards: [
                    { icon: "brush", title: "Liquid Glass performance", text: "Rendering layered blur and translucent surfaces smoothly on Android" },
                    { icon: "clock", title: "Lyric sync", text: "Keeping karaoke-style lyric timing locked to audio playback" },
                    { icon: "bolt", title: "DSP stability", text: "Applying real-time equalizer adjustments without audio glitches" },
                ],
            },
            results: {
                heading: "Results",
                text: "Released and shared as an open-source Android music app with a full feature set across UI, lyrics, offline playback, and audio DSP.",
                cards: [
                    { icon: "check", title: "Shipped", text: "Full Android experience with Liquid Glass UI and Material You" },
                    { icon: "globe", title: "Explore", text: "Shared publicly with the Android & open-source community" },
                ],
            },
        },
    },
];
export const projectById = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));
