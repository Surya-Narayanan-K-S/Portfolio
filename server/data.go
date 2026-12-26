package main

import "time"

type Education struct {
	School string `json:"school"`
	Course string `json:"course"`
	Status string `json:"status"`
	Place  string `json:"place"`
}

type Highlight struct {
	Value   string `json:"value"`
	Caption string `json:"caption"`
}

type Profile struct {
	Name       string      `json:"name"`
	Role       string      `json:"role"`
	Location   string      `json:"location"`
	Bio        string      `json:"bio"`
	LinkedIn   string      `json:"linkedin"`
	Education  []Education `json:"education"`
	Highlights []Highlight `json:"highlights"`
}

type Project struct {
	ID          string   `json:"id"`
	Number      string   `json:"number"`
	Name        string   `json:"name"`
	Subtitle    string   `json:"subtitle"`
	Description string   `json:"description"`
	TechStack   []string `json:"techStack"`
	Features    []string `json:"features"`
	DemoURL     string   `json:"demoUrl,omitempty"`
}

type SkillGroup struct {
	Category string   `json:"category"`
	Items    []string `json:"items"`
}

type ContactRequest struct {
	Name    string `json:"name"`
	Email   string `json:"email"`
	Message string `json:"message"`
}

type ContactResponse struct {
	ID        string    `json:"id"`
	Status    string    `json:"status"`
	Received  time.Time `json:"received"`
	Recipient string    `json:"recipient"`
}

func getProfileData() Profile {
	return Profile{
		Name:     "Surya Narayanan K S",
		Role:     "Software Developer @ ETA HELIX | EEE @ SREC | Embedded Systems & IoT | AI/ML | Web & UI/UX",
		Location: "Coimbatore, Tamil Nadu, India",
		Bio:      "Electrical and Electronics Engineering student at Sri Ramakrishna Engineering College (SREC) and Software Developer at ETA HELIX, building practical solutions at the intersection of electronics, software, and emerging technologies.",
		LinkedIn: "https://www.linkedin.com/in/surya-narayanan-k-s/",
		Education: []Education{
			{
				School: "Sri Ramakrishna Engineering College (SREC)",
				Course: "B.E. Electrical and Electronics Engineering",
				Status: "Currently pursuing",
				Place:  "Coimbatore, Tamil Nadu",
			},
			{
				School: "Amrita Vidyalayam",
				Course: "High School Education",
				Status: "Completed",
				Place:  "Coimbatore, Tamil Nadu",
			},
		},
		Highlights: []Highlight{
			{Value: "Top 200", Caption: "L&T TECHgium 10th Ed. PoC Round"},
			{Value: "ETA HELIX", Caption: "Software Developer · Co-creator of ATTENIX"},
		},
	}
}

func getProjectsData() []Project {
	return []Project{
		{
			ID:          "attenix",
			Number:      "P01",
			Name:        "ATTENIX",
			Subtitle:    "Every Presence. Connected.",
			Description: "Smart academic attendance management platform developed under ETA HELIX with Nithin Annamalai R, featuring period-wise tracking, analytics, and role-based dashboards.",
			TechStack:   []string{"React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "REST APIs"},
			Features:    []string{"Period-wise attendance", "Student, Faculty & Admin dashboards", "Interactive analytics", "Role-based access control"},
		},
		{
			ID:          "v2v-connect",
			Number:      "P02",
			Name:        "V2V Connect",
			Subtitle:    "L&T TECHgium 10th Edition · Top 200 Across India",
			Description: "Intelligent vehicle-to-vehicle communication hardware and software prototype built to enhance collision prevention and operational safety in challenging environments.",
			TechStack:   []string{"Embedded Systems", "IoT", "Python", "V2V Communication", "Sensors"},
			Features:    []string{"Real-time V2V alerts", "Collision prevention", "Working hardware PoC"},
		},
		{
			ID:          "beatflow",
			Number:      "P03",
			Name:        "Beatflow",
			Subtitle:    "Open-Source Android Music Experience",
			Description: "Ad-free Android music player built with Kotlin and Jetpack Compose featuring Apple-inspired Liquid Glass UI, synchronized karaoke lyrics, offline downloads, Material You, ShazamKit, and Audio DSP.",
			TechStack:   []string{"Kotlin", "Jetpack Compose", "Android", "Material You", "ShazamKit", "Audio DSP"},
			Features:    []string{"Liquid Glass UI", "Synchronized karaoke lyrics", "Offline downloads", "Audio DSP & equalizer"},
			DemoURL:     "https://lnkd.in/gyWsRvx6",
		},
	}
}

func getSkillsData() []SkillGroup {
	return []SkillGroup{
		{Category: "Languages", Items: []string{"Python", "JavaScript", "TypeScript", "Kotlin", "Java"}},
		{Category: "Web & Frontend", Items: []string{"React.js", "Next.js", "HTML / CSS", "Tailwind CSS", "Three.js"}},
		{Category: "Backend & APIs", Items: []string{"Node.js", "Express.js", "Go", "REST APIs"}},
		{Category: "Mobile", Items: []string{"Android", "Jetpack Compose", "Material You"}},
		{Category: "Embedded & EEE", Items: []string{"Embedded Systems", "IoT", "NFC", "ETAP", "Power Systems"}},
		{Category: "AI & Design", Items: []string{"AI / ML", "LLMs", "UI/UX Design", "Figma"}},
	}
}
