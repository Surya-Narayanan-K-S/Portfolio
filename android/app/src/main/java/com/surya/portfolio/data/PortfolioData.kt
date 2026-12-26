package com.surya.portfolio.data

data class EducationItem(
    val school: String,
    val course: String,
    val status: String,
    val place: String,
)

data class HighlightItem(
    val value: String,
    val caption: String,
)

data class ProjectItem(
    val id: String,
    val number: String,
    val name: String,
    val subtitle: String,
    val description: String,
    val stack: List<String>,
    val features: List<String>,
)

data class SkillCategory(
    val label: String,
    val skills: List<String>,
)

object PortfolioRepository {
    const val NAME = "Surya Narayanan K S"
    const val HEADLINE = "Software Developer @ ETA HELIX | EEE @ SREC | Embedded Systems & IoT | AI/ML | Web & UI/UX"
    const val LOCATION = "Coimbatore, Tamil Nadu, India"
    const val BIO =
        "Electrical and Electronics Engineering student at Sri Ramakrishna Engineering College (SREC) and Software Developer at ETA HELIX, passionate about building practical solutions across embedded systems, IoT, AI/ML, and full-stack web development."
    const val LINKEDIN_URL = "https://www.linkedin.com/in/surya-narayanan-k-s/"

    val education = listOf(
        EducationItem(
            school = "Sri Ramakrishna Engineering College (SREC)",
            course = "B.E. Electrical and Electronics Engineering",
            status = "Currently pursuing",
            place = "Coimbatore, Tamil Nadu",
        ),
        EducationItem(
            school = "Amrita Vidyalayam",
            course = "High School Education",
            status = "Completed",
            place = "Coimbatore, Tamil Nadu",
        ),
    )

    val highlights = listOf(
        HighlightItem("Top 200", "L&T TECHgium 10th Ed. PoC Round"),
        HighlightItem("ETA HELIX", "Software Developer · Co-creator of ATTENIX"),
    )

    val skills = listOf(
        SkillCategory("Languages", listOf("Python", "JavaScript", "Kotlin", "Go", "Java")),
        SkillCategory("Web & UI/UX", listOf("React.js", "Next.js", "HTML / CSS", "Tailwind CSS", "Figma")),
        SkillCategory("Backend", listOf("Node.js", "Express.js", "Go HTTP", "REST APIs")),
        SkillCategory("Mobile", listOf("Android", "Jetpack Compose", "Material You")),
        SkillCategory("Embedded & EEE", listOf("Embedded Systems", "IoT", "NFC", "ETAP", "Power Systems")),
        SkillCategory("AI & ML", listOf("AI / ML", "LLMs", "LegalTech AI")),
    )

    val projects = listOf(
        ProjectItem(
            id = "attenix",
            number = "P01",
            name = "ATTENIX",
            subtitle = "Every Presence. Connected.",
            description = "Smart digital attendance management platform developed at ETA HELIX with Nithin Annamalai R, bringing period-wise tracking, analytics, and role-based dashboards to educational institutions.",
            stack = listOf("React", "JavaScript", "Tailwind CSS", "Node.js", "Express.js"),
            features = listOf("Period-wise tracking", "Student, Faculty & Admin dashboards", "Live analytics", "Role-based access"),
        ),
        ProjectItem(
            id = "v2v-connect",
            number = "P02",
            name = "V2V Connect",
            subtitle = "L&T TECHgium 10th Edition · Top 200 Across India",
            description = "Intelligent vehicle-to-vehicle communication hardware and software prototype built at SREC EEE to enhance collision prevention and operational safety in challenging environments.",
            stack = listOf("Embedded Systems", "IoT", "Python", "V2V Sensors"),
            features = listOf("Real-time V2V alerts", "Collision prevention", "Working hardware PoC"),
        ),
        ProjectItem(
            id = "beatflow",
            number = "P03",
            name = "Beatflow",
            subtitle = "Open-Source Android Music Experience",
            description = "Ad-free Android music player built with Kotlin and Jetpack Compose featuring Apple-inspired Liquid Glass UI, synchronized karaoke lyrics, offline downloads, Material You, ShazamKit, and Audio DSP.",
            stack = listOf("Kotlin", "Jetpack Compose", "Material You", "ShazamKit", "Audio DSP"),
            features = listOf("Liquid Glass UI", "Synchronized karaoke lyrics", "Offline downloads", "Audio DSP & equalizer"),
        ),
    )
}
