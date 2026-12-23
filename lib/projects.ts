import { readdirSync } from "node:fs"

const projects = [
  {
    "id": 1,
    "title": "Goofii",
    "category": "Social Discovery Platform",
    "description": "Designed a mood-based social experience that helps college students discover conversations and connect naturally through anonymous group rooms.",
    "tags": [
      "Product Design",
      "UX Research",
      "Mobile UI",
      "Figma"
    ],
    "url": "",
    "folder": "goofii"
  },
  {
    "id": 2,
    "title": "Novix",
    "category": "Mental Health Platform",
    "description": "Designed a mental health platform that brings mood tracking, guided journaling and therapist discovery into a single approachable experience.",
    "tags": [
      "UX Research",
      "User Flows",
      "UI Design",
      "Prototyping"
    ],
    "url": "",
    "folder": "novix"
  },
  {
    "id": 3,
    "title": "Mouj Mahal",
    "category": "Online Ticket Booking Experience",
    "description": "Created a responsive booking experience that allows visitors to explore and reserve tickets directly online.",
    "tags": [
      "Web Design",
      "Responsive UI",
      "User Experience",
      "Freelance"
    ],
    "url": "",
    "folder": "mouj-mahal"
  },
  {
    "id": 4,
    "title": "Yoga Pose Perfect",
    "category": "Interactive Fitness Experience",
    "description": "Designed a real-time yoga coaching interface with visual posture feedback, progress tracking and personal performance insights.",
    "tags": [
      "Interaction Design",
      "Dashboard Design",
      "UI/UX"
    ],
    "url": "",
    "folder": "yoga-pose-perfect"
  },
  {
    "id": 5,
    "title": "Recruiter-X",
    "category": "Recruitment Dashboard",
    "description": "Created a recruitment dashboard that helps recruiters manage hiring projects, review ranked candidates and access results efficiently.",
    "tags": [
      "Dashboard Design",
      "Information Architecture",
      "Web UI"
    ],
    "url": "",
    "folder": "recruiter-x"
  },
  {
    "id": 6,
    "title": "Advocate",
    "category": "Legal Services",
    "description": "An interface design for legal services.",
    "tags": [
      "UI/UX",
      "Legal Services"
    ],
    "url": "",
    "folder": "advocate"
  },
  {
    "id": 7,
    "title": "Mood Tracker",
    "category": "Personal Wellbeing",
    "description": "A design for recording and reviewing moods over time.",
    "tags": [
      "UI Design",
      "Mood Tracking"
    ],
    "url": "",
    "folder": "mood-tracker"
  },
  {
    "id": 8,
    "title": "Checklist Design",
    "category": "Task Management",
    "description": "A checklist interface for keeping track of tasks and marking them complete.",
    "tags": [
      "UI Design",
      "Interaction Design"
    ],
    "url": "",
    "folder": "checklist-design"
  },
  {
    "id": 9,
    "title": "Shahi Rasoda Logo",
    "category": "Brand Identity",
    "description": "A logo design for Shahi Rasoda.",
    "tags": [
      "Logo Design",
      "Visual Identity"
    ],
    "url": "",
    "folder": "shahi-rasoda-logo"
  },
  {
    "id": 10,
    "title": "Schedule Tracker",
    "category": "Time Management",
    "description": "A scheduling interface for keeping track of upcoming activities.",
    "tags": [
      "UI/UX",
      "Scheduling"
    ],
    "url": "",
    "folder": "schedule-tracker"
  },
  {
    "id": 11,
    "title": "Restaurant Intelligence System",
    "category": "Restaurant Analytics",
    "description": "An interface for reviewing restaurant data.",
    "tags": [
      "UI/UX",
      "Analytics"
    ],
    "url": "",
    "folder": "restaurant-intelligence-system"
  },
  {
    "id": 12,
    "title": "AI Mom",
    "category": "AI Interface Design",
    "description": "",
    "tags": ["UI/UX", "AI"],
    "url": "",
    "folder": "ai-mom"
  },
  {
    "id": 13,
    "title": "Game",
    "category": "Game Interface Design",
    "description": "",
    "tags": ["Game UI", "Interaction Design"],
    "url": "",
    "folder": "game"
  }
]

export function getProjects() {
  return projects.map(project => {
    const directory = "projects/" + project.folder
    const images = readdirSync("public/" + directory, { withFileTypes: true })
      .filter(entry => entry.isFile() && !entry.name.startsWith(".") && /\.(png|jpe?g|webp|avif|gif)$/i.test(entry.name))
      .map(entry => entry.name)
      .sort((a, b) => Number(/^cover\./i.test(b)) - Number(/^cover\./i.test(a))
        || a.localeCompare(b, "en", { numeric: true }))
      .map(name => "/" + directory + "/" + encodeURIComponent(name))
    return { ...project, images }
  })
}

export type Project = ReturnType<typeof getProjects>[number]
