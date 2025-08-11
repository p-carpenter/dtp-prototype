"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, ArrowLeft, Mail, CheckCircle, Award, Clock, BookOpen, Briefcase } from "lucide-react"

interface Question {
  id: string
  text: string
  type: "radio" | "checkbox" | "slider"
  options?: { key: string; label: string }[]
  tier: number
  weights: Record<string, Record<string, number>>
}

interface Answer {
  questionId: string
  value: string | string[]
}

interface TLevelPathway {
  id: string
  name: string
  sector: string
  description: string
  detailedDescription: string
  subjects: string[]
  careerPaths: string[]
  workExperience: string
  entryRequirements: string[]
  progressionRoutes: string[]
  timetable: {
    day: string
    sessions: { time: string; subject: string; type: string }[]
  }[]
  keyFacts: {
    duration: string
    workPlacement: string
    assessment: string
    equivalency: string
  }
}

const questions: Question[] = [
  // Tier 0 - Essential Demographics
  {
    id: "Q0-1",
    text: "Which GCSE subjects do you enjoy the most?",
    type: "checkbox",
    tier: 0,
    options: [
      { key: "maths", label: "Mathematics" },
      { key: "english", label: "English" },
      { key: "science", label: "Science (Biology/Chemistry/Physics)" },
      { key: "computing", label: "Computer Science" },
      { key: "art", label: "Art & Design" },
      { key: "business", label: "Business Studies" },
      { key: "dt", label: "Design & Technology" },
      { key: "history", label: "History" },
      { key: "media", label: "Media Studies" },
      { key: "pe", label: "Physical Education" },
    ],
    weights: {
      digital: { computing: 3, maths: 2, dt: 1 },
      engineering: { maths: 3, science: 3, dt: 2 },
      health: { science: 4, english: 2 },
      business: { business: 4, maths: 2, english: 2 },
      creative: { art: 4, media: 3, english: 2, dt: 1 },
      childcare: { english: 3, pe: 2, science: 1 },
      legal: { english: 4, history: 3, business: 1 },
      agriculture: { science: 3, maths: 2 },
      construction: { maths: 3, dt: 3, science: 2 },
    },
  },
  {
    id: "Q0-2",
    text: "What is your favourite way to learn something new?",
    type: "radio",
    tier: 0,
    options: [
      { key: "demos", label: "Watching demonstrations" },
      { key: "doing", label: "Doing it myself hands-on" },
      { key: "reading", label: "Reading and research" },
      { key: "discussing", label: "Discussing with others" },
    ],
    weights: {
      digital: { doing: 3, demos: 2 },
      engineering: { doing: 4, demos: 2 },
      health: { discussing: 3, reading: 2, doing: 2 },
      business: { discussing: 3, reading: 3 },
      creative: { doing: 3, demos: 2 },
      childcare: { discussing: 4, doing: 2 },
      legal: { reading: 4, discussing: 3 },
      agriculture: { doing: 4, demos: 2 },
      construction: { doing: 4, demos: 3 },
    },
  },
  {
    id: "Q0-3",
    text: "After finishing a T-Level, which path interests you more?",
    type: "radio",
    tier: 0,
    options: [
      { key: "university", label: "University" },
      { key: "work", label: "Going straight into work" },
      { key: "unsure", label: "Not sure yet" },
    ],
    weights: {
      digital: { work: 2, university: 2 },
      engineering: { work: 3, university: 2 },
      health: { university: 3, work: 2 },
      business: { work: 3, university: 2 },
      creative: { work: 2, university: 2 },
      childcare: { work: 2, university: 3 },
      legal: { university: 4, work: 1 },
      agriculture: { work: 3, university: 1 },
      construction: { work: 4, university: 1 },
    },
  },
  // Tier 1 - Broad Interest Scan
  {
    id: "Q1-1",
    text: "Which of these activities sounds most exciting?",
    type: "radio",
    tier: 1,
    options: [
      { key: "robot", label: "Building a robot" },
      { key: "game", label: "Designing a game" },
      { key: "lab", label: "Assisting in a hospital lab" },
      { key: "campaign", label: "Running social media campaigns" },
      { key: "film", label: "Creating a short film" },
      { key: "garden", label: "Designing a garden" },
      { key: "building", label: "Constructing a building" },
      { key: "children", label: "Teaching children" },
    ],
    weights: {
      digital: { game: 3, robot: 2 },
      engineering: { robot: 4, building: 2 },
      health: { lab: 4 },
      business: { campaign: 3 },
      creative: { game: 2, film: 4, campaign: 2 },
      childcare: { children: 4 },
      legal: {},
      agriculture: { garden: 4 },
      construction: { building: 4, robot: 1 },
    },
  },
  {
    id: "Q1-2",
    text: "Do you prefer creating things digitally or physically?",
    type: "radio",
    tier: 1,
    options: [
      { key: "digital", label: "Digital" },
      { key: "physical", label: "Physical" },
      { key: "both", label: "Both" },
      { key: "unsure", label: "Not sure" },
    ],
    weights: {
      digital: { digital: 4, both: 2 },
      engineering: { physical: 4, both: 3 },
      health: { physical: 2, both: 2 },
      business: { digital: 2, both: 2 },
      creative: { digital: 3, physical: 2, both: 3 },
      childcare: { physical: 3, both: 2 },
      legal: { digital: 2 },
      agriculture: { physical: 4, both: 2 },
      construction: { physical: 4, both: 2 },
    },
  },
  {
    id: "Q1-3",
    text: "Pick the statement that best describes you:",
    type: "radio",
    tier: 1,
    options: [
      { key: "puzzles", label: "I like solving technical puzzles" },
      { key: "helping", label: "I like helping people directly" },
      { key: "aesthetic", label: "I like making things look good" },
      { key: "organizing", label: "I like organizing events or people" },
      { key: "outdoors", label: "I prefer working outdoors" },
      { key: "details", label: "I'm good with detailed paperwork" },
    ],
    weights: {
      digital: { puzzles: 4 },
      engineering: { puzzles: 3 },
      health: { helping: 4 },
      business: { organizing: 4, details: 2 },
      creative: { aesthetic: 4 },
      childcare: { helping: 4, organizing: 2 },
      legal: { details: 4, organizing: 2 },
      agriculture: { outdoors: 4 },
      construction: { puzzles: 2, outdoors: 3 },
    },
  },
  {
    id: "Q1-4",
    text: "Which work environment appeals to you most?",
    type: "radio",
    tier: 1,
    options: [
      { key: "office", label: "Modern office with computers" },
      { key: "workshop", label: "Workshop or factory floor" },
      { key: "studio", label: "Creative studio" },
      { key: "outdoors", label: "Outdoors in nature" },
      { key: "hospital", label: "Hospital or clinic" },
      { key: "school", label: "School or nursery" },
      { key: "courtroom", label: "Legal office or courtroom" },
    ],
    weights: {
      digital: { office: 4, studio: 2 },
      engineering: { workshop: 4, office: 2 },
      health: { hospital: 4 },
      business: { office: 4 },
      creative: { studio: 4, office: 1 },
      childcare: { school: 4 },
      legal: { courtroom: 4, office: 3 },
      agriculture: { outdoors: 4 },
      construction: { workshop: 3, outdoors: 3 },
    },
  },
  // Tier 2 questions for specific sectors
  {
    id: "QD-1",
    text: "Which digital area interests you more?",
    type: "radio",
    tier: 2,
    options: [
      { key: "software", label: "Developing software and apps" },
      { key: "cyber", label: "Cybersecurity and protecting systems" },
      { key: "data", label: "Data analysis and visualization" },
    ],
    weights: {
      "digital-software": { software: 3 },
      "digital-cyber": { cyber: 3 },
      "digital-data": { data: 3 },
    },
  },
  {
    id: "QC-1",
    text: "What type of creative work excites you most?",
    type: "radio",
    tier: 2,
    options: [
      { key: "video", label: "Video production and editing" },
      { key: "design", label: "Graphic design and branding" },
      { key: "animation", label: "Animation and special effects" },
    ],
    weights: {
      "creative-media": { video: 3, animation: 2 },
      "creative-design": { design: 3 },
    },
  },
  {
    id: "QB-1",
    text: "Which business area appeals to you?",
    type: "radio",
    tier: 2,
    options: [
      { key: "admin", label: "Administration and project management" },
      { key: "finance", label: "Finance and accounting" },
      { key: "marketing", label: "Marketing and sales" },
    ],
    weights: {
      "business-admin": { admin: 3 },
      "business-finance": { finance: 3 },
      "business-marketing": { marketing: 3 },
    },
  },
]

const tLevelPathways: TLevelPathway[] = [
  {
    id: "digital-software",
    name: "Digital Production, Design and Development",
    sector: "Digital",
    description: "Perfect for creative minds who love technology and want to build digital solutions.",
    detailedDescription:
      "This T-level combines technical programming skills with creative design thinking. You'll learn to develop websites, mobile apps, and digital experiences while understanding user needs and business requirements. The course covers both front-end and back-end development, giving you a comprehensive understanding of how digital products are built.",
    subjects: [
      "Web Development",
      "Mobile App Development",
      "User Experience Design",
      "Database Management",
      "Digital Project Management",
    ],
    careerPaths: [
      "Web Developer",
      "Mobile App Developer",
      "UX/UI Designer",
      "Digital Project Manager",
      "Software Tester",
    ],
    workExperience: "Work with leading tech companies, digital agencies, and start-ups on real client projects",
    entryRequirements: [
      "5 GCSEs at grade 4 or above",
      "Including English and Maths",
      "Grade 5 in a relevant subject like Computer Science (preferred)",
    ],
    progressionRoutes: [
      "Computer Science degree",
      "Digital Media degree",
      "Software Engineering apprenticeship",
      "Direct employment as Junior Developer",
    ],
    keyFacts: {
      duration: "2 years full-time",
      workPlacement: "45 days minimum industry placement",
      assessment: "Mix of coursework, practical projects, and exams",
      equivalency: "Equivalent to 3 A-levels",
    },
    timetable: {
      day: "Tuesday",
      sessions: [
        { time: "09:00-10:30", subject: "Web Development Fundamentals", type: "Practical" },
        { time: "10:45-12:15", subject: "User Experience Design", type: "Theory & Practice" },
        { time: "13:15-14:45", subject: "Database Management", type: "Practical" },
        { time: "15:00-16:30", subject: "Digital Project Workshop", type: "Group Project" },
      ],
    },
  },
  {
    id: "creative-media",
    name: "Creative Media Production",
    sector: "Creative",
    description: "For creative storytellers who want to work in film, TV, advertising, and digital media.",
    detailedDescription:
      "This T-level covers all aspects of media production from concept to completion. You'll learn video production, audio editing, graphic design, and digital marketing. The course emphasizes both creative skills and technical proficiency, preparing you for the modern media landscape where content creators need to be multi-skilled.",
    subjects: [
      "Video Production & Editing",
      "Audio Production",
      "Graphic Design",
      "Digital Marketing",
      "Media Law & Ethics",
    ],
    careerPaths: [
      "Video Editor",
      "Content Creator",
      "Social Media Manager",
      "Graphic Designer",
      "Production Assistant",
    ],
    workExperience:
      "Placements with TV studios, advertising agencies, production companies, and digital marketing firms",
    entryRequirements: [
      "5 GCSEs at grade 4 or above",
      "Including English and Maths",
      "Portfolio of creative work (preferred)",
    ],
    progressionRoutes: [
      "Media Production degree",
      "Film Studies degree",
      "Creative Industries apprenticeship",
      "Freelance creative work",
    ],
    keyFacts: {
      duration: "2 years full-time",
      workPlacement: "45 days minimum industry placement",
      assessment: "Portfolio-based assessment with practical projects",
      equivalency: "Equivalent to 3 A-levels",
    },
    timetable: {
      day: "Wednesday",
      sessions: [
        { time: "09:00-10:30", subject: "Video Production Workshop", type: "Practical" },
        { time: "10:45-12:15", subject: "Graphic Design Studio", type: "Creative Practice" },
        { time: "13:15-14:45", subject: "Digital Marketing Strategy", type: "Theory & Practice" },
        { time: "15:00-16:30", subject: "Media Project Development", type: "Group Project" },
      ],
    },
  },
  {
    id: "business-admin",
    name: "Business and Administration",
    sector: "Business",
    description: "Perfect for organized individuals who want to drive business success and manage operations.",
    detailedDescription:
      "This T-level develops essential business skills including project management, financial planning, and organizational leadership. You'll learn to use industry-standard business software, understand legal requirements, and develop communication skills essential for modern business environments.",
    subjects: [
      "Business Operations",
      "Project Management",
      "Financial Planning",
      "Business Law",
      "Communication & Presentation",
    ],
    careerPaths: [
      "Business Administrator",
      "Project Coordinator",
      "Office Manager",
      "Executive Assistant",
      "Operations Specialist",
    ],
    workExperience: "Placements with corporations, SMEs, government departments, and non-profit organizations",
    entryRequirements: [
      "5 GCSEs at grade 4 or above",
      "Including English and Maths",
      "Grade 5 in Business Studies (preferred)",
    ],
    progressionRoutes: [
      "Business Management degree",
      "Accounting & Finance degree",
      "Management apprenticeship",
      "Direct employment in business roles",
    ],
    keyFacts: {
      duration: "2 years full-time",
      workPlacement: "45 days minimum industry placement",
      assessment: "Business reports, presentations, and practical assessments",
      equivalency: "Equivalent to 3 A-levels",
    },
    timetable: {
      day: "Thursday",
      sessions: [
        { time: "09:00-10:30", subject: "Business Operations", type: "Theory & Case Studies" },
        { time: "10:45-12:15", subject: "Project Management Workshop", type: "Practical" },
        { time: "13:15-14:45", subject: "Financial Planning", type: "Theory & Practice" },
        { time: "15:00-16:30", subject: "Business Presentation Skills", type: "Practice" },
      ],
    },
  },
  {
    id: "health-science",
    name: "Health and Science",
    sector: "Health",
    description: "Ideal for those passionate about healthcare and interested in scientific approaches to medicine.",
    detailedDescription:
      "This T-level provides a strong foundation in both healthcare practices and scientific principles. You'll gain hands-on experience in laboratory techniques, patient care basics, and health research methods. The course is designed to prepare you for various roles in the healthcare sector, from clinical support to research assistance.",
    subjects: [
      "Human Biology & Anatomy",
      "Laboratory Techniques",
      "Healthcare Practices",
      "Research Methods",
      "Health & Safety in Healthcare",
    ],
    careerPaths: [
      "Healthcare Assistant",
      "Laboratory Technician",
      "Clinical Research Assistant",
      "Physiotherapy Assistant",
      "Medical Equipment Technician",
    ],
    workExperience: "Placements in hospitals, clinics, research laboratories, and community health services",
    entryRequirements: [
      "5 GCSEs at grade 4 or above",
      "Including English and Maths",
      "Grade 5 in Science subjects (essential)",
    ],
    progressionRoutes: [
      "Biomedical Science degree",
      "Nursing degree",
      "Healthcare Science apprenticeship",
      "Medical Laboratory Assistant roles",
    ],
    keyFacts: {
      duration: "2 years full-time",
      workPlacement: "45 days minimum industry placement",
      assessment: "Practical assessments, laboratory reports, and written exams",
      equivalency: "Equivalent to 3 A-levels",
    },
    timetable: {
      day: "Friday",
      sessions: [
        { time: "09:00-10:30", subject: "Human Biology", type: "Theory" },
        { time: "10:45-12:15", subject: "Laboratory Techniques", type: "Practical" },
        { time: "13:15-14:45", subject: "Healthcare Practices", type: "Simulation" },
        { time: "15:00-16:30", subject: "Research Project", type: "Independent Study" },
      ],
    },
  },
  {
    id: "childcare-education",
    name: "Childcare and Education",
    sector: "Childcare",
    description: "For nurturing individuals who want to support children's development and learning.",
    detailedDescription:
      "This T-level focuses on child development, educational psychology, and practical childcare skills. You'll learn about different learning styles, behavior management, safeguarding, and how to create engaging educational activities. The course prepares you for roles in nurseries, schools, and childcare settings.",
    subjects: [
      "Child Development",
      "Educational Psychology",
      "Safeguarding & Child Protection",
      "Learning Activities & Play",
      "Special Educational Needs",
    ],
    careerPaths: [
      "Nursery Assistant",
      "Teaching Assistant",
      "Childcare Worker",
      "Play Therapist Assistant",
      "Family Support Worker",
    ],
    workExperience: "Placements in nurseries, primary schools, children's centers, and special needs facilities",
    entryRequirements: ["5 GCSEs at grade 4 or above", "Including English and Maths", "DBS check required"],
    progressionRoutes: [
      "Early Childhood Studies degree",
      "Primary Education degree",
      "Childcare apprenticeship",
      "Direct employment in childcare",
    ],
    keyFacts: {
      duration: "2 years full-time",
      workPlacement: "45 days minimum industry placement",
      assessment: "Practical observations, case studies, and written assignments",
      equivalency: "Equivalent to 3 A-levels",
    },
    timetable: {
      day: "Monday",
      sessions: [
        { time: "09:00-10:30", subject: "Child Development Theory", type: "Theory" },
        { time: "10:45-12:15", subject: "Learning Activities Workshop", type: "Practical" },
        { time: "13:15-14:45", subject: "Safeguarding & Protection", type: "Theory & Case Studies" },
        { time: "15:00-16:30", subject: "Placement Reflection", type: "Discussion" },
      ],
    },
  },
  {
    id: "legal-services",
    name: "Legal Services",
    sector: "Legal",
    description: "For detail-oriented individuals interested in law, justice, and legal procedures.",
    detailedDescription:
      "This T-level provides a comprehensive introduction to the legal system, legal research, and client services. You'll learn about different areas of law, legal documentation, court procedures, and client communication. The course prepares you for paralegal roles and further legal studies.",
    subjects: [
      "Legal System & Procedures",
      "Legal Research & Writing",
      "Client Services",
      "Criminal & Civil Law",
      "Legal Technology",
    ],
    careerPaths: ["Paralegal", "Legal Secretary", "Court Clerk", "Legal Researcher", "Compliance Assistant"],
    workExperience: "Placements with law firms, courts, legal aid organizations, and corporate legal departments",
    entryRequirements: ["5 GCSEs at grade 4 or above", "Including English and Maths", "Grade 6 in English (preferred)"],
    progressionRoutes: [
      "Law degree",
      "Legal Studies degree",
      "Paralegal apprenticeship",
      "Direct employment in legal services",
    ],
    keyFacts: {
      duration: "2 years full-time",
      workPlacement: "45 days minimum industry placement",
      assessment: "Legal research projects, case studies, and written exams",
      equivalency: "Equivalent to 3 A-levels",
    },
    timetable: {
      day: "Tuesday",
      sessions: [
        { time: "09:00-10:30", subject: "Legal System & Procedures", type: "Theory" },
        { time: "10:45-12:15", subject: "Legal Research Workshop", type: "Practical" },
        { time: "13:15-14:45", subject: "Client Services Training", type: "Role Play" },
        { time: "15:00-16:30", subject: "Case Study Analysis", type: "Group Work" },
      ],
    },
  },
  {
    id: "agriculture-land",
    name: "Agriculture, Land Management and Production",
    sector: "Agriculture",
    description: "For those passionate about sustainable farming, environmental conservation, and food production.",
    detailedDescription:
      "This T-level covers modern farming techniques, sustainable agriculture, land management, and food production systems. You'll learn about crop science, animal husbandry, environmental conservation, and agricultural technology. The course prepares you for careers in farming, conservation, and agricultural business.",
    subjects: [
      "Crop Science & Production",
      "Animal Husbandry",
      "Sustainable Agriculture",
      "Land Management",
      "Agricultural Technology",
    ],
    careerPaths: [
      "Farm Manager",
      "Agricultural Technician",
      "Conservation Officer",
      "Agricultural Sales Representative",
      "Food Production Supervisor",
    ],
    workExperience:
      "Placements on farms, agricultural research centers, conservation organizations, and food production facilities",
    entryRequirements: ["5 GCSEs at grade 4 or above", "Including English and Maths", "Grade 5 in Science (preferred)"],
    progressionRoutes: [
      "Agricultural Science degree",
      "Environmental Science degree",
      "Agricultural apprenticeship",
      "Farm management roles",
    ],
    keyFacts: {
      duration: "2 years full-time",
      workPlacement: "45 days minimum industry placement",
      assessment: "Practical assessments, field reports, and written exams",
      equivalency: "Equivalent to 3 A-levels",
    },
    timetable: {
      day: "Wednesday",
      sessions: [
        { time: "09:00-10:30", subject: "Crop Science", type: "Theory & Field Work" },
        { time: "10:45-12:15", subject: "Animal Husbandry", type: "Practical" },
        { time: "13:15-14:45", subject: "Sustainable Agriculture", type: "Theory & Practice" },
        { time: "15:00-16:30", subject: "Agricultural Technology", type: "Practical" },
      ],
    },
  },
  {
    id: "construction-building",
    name: "Construction and Building Services",
    sector: "Construction",
    description: "For hands-on learners who want to build the infrastructure and buildings of the future.",
    detailedDescription:
      "This T-level covers construction techniques, building services, project management, and health & safety in construction. You'll learn about different construction methods, electrical and plumbing systems, sustainable building practices, and construction technology. The course prepares you for various roles in the construction industry.",
    subjects: [
      "Construction Techniques",
      "Building Services Engineering",
      "Construction Project Management",
      "Health & Safety in Construction",
      "Sustainable Building Practices",
    ],
    careerPaths: [
      "Construction Technician",
      "Site Supervisor",
      "Building Services Engineer",
      "Quantity Surveyor Assistant",
      "Construction Project Coordinator",
    ],
    workExperience: "Placements with construction companies, building contractors, and engineering firms",
    entryRequirements: [
      "5 GCSEs at grade 4 or above",
      "Including English and Maths",
      "Grade 5 in Design & Technology (preferred)",
    ],
    progressionRoutes: [
      "Civil Engineering degree",
      "Construction Management degree",
      "Construction apprenticeship",
      "Direct employment in construction",
    ],
    keyFacts: {
      duration: "2 years full-time",
      workPlacement: "45 days minimum industry placement",
      assessment: "Practical projects, technical reports, and written exams",
      equivalency: "Equivalent to 3 A-levels",
    },
    timetable: {
      day: "Thursday",
      sessions: [
        { time: "09:00-10:30", subject: "Construction Techniques", type: "Practical Workshop" },
        { time: "10:45-12:15", subject: "Building Services Engineering", type: "Theory & Practice" },
        { time: "13:15-14:45", subject: "Health & Safety Training", type: "Theory & Simulation" },
        { time: "15:00-16:30", subject: "Construction Project Planning", type: "Group Project" },
      ],
    },
  },
]

export default function TLevelsQuestionnaire() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [showResults, setShowResults] = useState(false)
  const [email, setEmail] = useState("")
  const [emailSent, setEmailSent] = useState(false)
  const [showCertificate, setShowCertificate] = useState(false)
  const [sectorScores, setSectorScores] = useState<Record<string, number>>({
    digital: 0,
    engineering: 0,
    health: 0,
    business: 0,
    creative: 0,
    childcare: 0,
    legal: 0,
    agriculture: 0,
    construction: 0,
  })
  const [questionSequence, setQuestionSequence] = useState<string[]>([])

  // Initialize question sequence with Tier 0 questions
  useEffect(() => {
    const tier0Questions = questions.filter((q) => q.tier === 0).map((q) => q.id)
    setQuestionSequence(tier0Questions)
  }, [])

  const getCurrentQuestion = () => {
    if (currentQuestionIndex >= questionSequence.length) return null
    const questionId = questionSequence[currentQuestionIndex]
    return questions.find((q) => q.id === questionId) || null
  }

  const selectNextQuestion = () => {
    const answeredQuestions = new Set(answers.map((a) => a.questionId))
    const currentTier = getCurrentTier()

    // Get available questions for current tier
    let availableQuestions = questions.filter((q) => q.tier === currentTier && !answeredQuestions.has(q.id))

    // If no more questions in current tier, move to next tier
    if (availableQuestions.length === 0) {
      const nextTier = currentTier + 1
      if (nextTier === 2) {
        // For Tier 2, only show questions for top sectors
        const topSectors = getTopSectors(2)
        availableQuestions = questions.filter(
          (q) =>
            q.tier === nextTier &&
            !answeredQuestions.has(q.id) &&
            topSectors.some((sector) => {
              // Match question IDs to sectors
              if (sector === "digital" && q.id.startsWith("QD")) return true
              if (sector === "creative" && q.id.startsWith("QC")) return true
              if (sector === "business" && q.id.startsWith("QB")) return true
              return false
            }),
        )
      } else {
        availableQuestions = questions.filter((q) => q.tier === nextTier && !answeredQuestions.has(q.id))
      }
    }

    if (availableQuestions.length === 0) {
      return null // No more questions
    }

    // For simplicity, just return the first available question
    // In a real implementation, you'd calculate information gain
    return availableQuestions[0].id
  }

  const getCurrentTier = (): number => {
    const answeredTier0 = answers.filter((a) => {
      const q = questions.find((q) => q.id === a.questionId)
      return q?.tier === 0
    }).length

    const tier0Total = questions.filter((q) => q.tier === 0).length

    if (answeredTier0 < tier0Total) return 0

    const answeredTier1 = answers.filter((a) => {
      const q = questions.find((q) => q.id === a.questionId)
      return q?.tier === 1
    }).length

    // Move to tier 2 after answering some tier 1 questions
    if (answeredTier1 >= 2) return 2

    return 1 // Broad interest scan
  }

  const getTopSectors = (count: number): string[] => {
    return Object.entries(sectorScores)
      .sort(([, a], [, b]) => b - a)
      .slice(0, count)
      .map(([sector]) => sector)
  }

  const handleAnswer = (value: string | string[]) => {
    const currentQuestion = getCurrentQuestion()
    if (!currentQuestion) return

    const newAnswers = answers.filter((a) => a.questionId !== currentQuestion.id)
    newAnswers.push({ questionId: currentQuestion.id, value })
    setAnswers(newAnswers)

    // Update sector scores
    const newScores = { ...sectorScores }

    if (Array.isArray(value)) {
      // Handle checkbox answers
      value.forEach((selectedValue) => {
        Object.entries(currentQuestion.weights).forEach(([sector, weights]) => {
          if (weights[selectedValue]) {
            newScores[sector] = (newScores[sector] || 0) + weights[selectedValue]
          }
        })
      })
    } else {
      // Handle radio answers
      Object.entries(currentQuestion.weights).forEach(([sector, weights]) => {
        if (weights[value]) {
          newScores[sector] = (newScores[sector] || 0) + weights[value]
        }
      })
    }

    setSectorScores(newScores)
  }

  const getCurrentAnswer = () => {
    const currentQuestion = getCurrentQuestion()
    if (!currentQuestion) return ""
    return answers.find((a) => a.questionId === currentQuestion.id)?.value || ""
  }

  const nextQuestion = () => {
    const nextQuestionId = selectNextQuestion()

    if (!nextQuestionId) {
      setShowResults(true)
      return
    }

    const newSequence = [...questionSequence]
    if (!newSequence.includes(nextQuestionId)) {
      newSequence.push(nextQuestionId)
      setQuestionSequence(newSequence)
    }

    setCurrentQuestionIndex(currentQuestionIndex + 1)
  }

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const getRecommendedTLevel = (): TLevelPathway => {
    // Find the sector with highest score
    const topSector = Object.entries(sectorScores).sort(([, a], [, b]) => b - a)[0][0]

    console.log("Sector scores:", sectorScores)
    console.log("Top sector:", topSector)

    // Map sectors to specific pathways
    const sectorToPathway: Record<string, string> = {
      digital: "digital-software",
      creative: "creative-media",
      business: "business-admin",
      health: "health-science",
      childcare: "childcare-education",
      legal: "legal-services",
      agriculture: "agriculture-land",
      construction: "construction-building",
      engineering: "construction-building", // Map engineering to construction for now
    }

    const pathwayId = sectorToPathway[topSector] || "digital-software"
    return tLevelPathways.find((p) => p.id === pathwayId) || tLevelPathways[0]
  }

  const sendEmail = () => {
    setTimeout(() => {
      setEmailSent(true)
    }, 1000)
  }

  const currentQuestion = getCurrentQuestion()
  const progress =
    questionSequence.length > 0 ? ((currentQuestionIndex + 1) / Math.min(questionSequence.length + 1, 10)) * 100 : 0

  if (showCertificate) {
    const recommendedTLevel = getRecommendedTLevel()

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 flex items-center justify-center">
        <div className="max-w-lg w-full">
          {/* Modern Badge */}
          <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-8 rounded-3xl shadow-2xl border border-purple-400/20">
            <div className="text-center text-white">
              {/* Badge Icon */}
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-2xl mb-6 backdrop-blur-sm">
                <Award className="h-10 w-10 text-white" />
              </div>

              {/* Badge Title */}
              <h1 className="text-2xl font-bold mb-2">T-Level Explorer</h1>
              <div className="w-16 h-1 bg-white/40 mx-auto mb-6 rounded-full"></div>

              {/* Achievement Text */}
              <p className="text-white/90 mb-4">Successfully completed the</p>
              <h2 className="text-xl font-semibold mb-6">UK T-Levels Discovery Quest</h2>

              {/* Recommended Pathway */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mb-6 border border-white/20">
                <p className="text-white/80 text-sm mb-2">Your perfect match:</p>
                <h3 className="text-lg font-bold text-white">{recommendedTLevel.name}</h3>
              </div>

              {/* Badge Footer */}
              <div className="flex items-center justify-between text-white/60 text-xs mb-6">
                <span>Completed {new Date().toLocaleDateString()}</span>
                <span>ID: TL-{Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={() => setShowCertificate(false)}
                  variant="outline"
                  className="flex-1 bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm"
                >
                  Back to Results
                </Button>
                <Button
                  onClick={() => {
                    // Create a shareable image or download
                    window.print()
                  }}
                  className="flex-1 bg-white text-purple-600 hover:bg-white/90 font-semibold"
                >
                  Save Badge
                </Button>
              </div>
            </div>
          </div>

          {/* Share Text */}
          <p className="text-center text-white/60 text-sm mt-4">
            🎉 Share your achievement and inspire others to discover their perfect T-Level!
          </p>
        </div>
      </div>
    )
  }

  if (showResults) {
    const recommendedTLevel = getRecommendedTLevel()

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Personalized T-Level Recommendation</h1>
            <p className="text-xl text-gray-600">
              Based on your answers, we think this T-level would be perfect for you!
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main recommendation */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader className="text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
                  <CardTitle className="text-3xl">{recommendedTLevel.name}</CardTitle>
                  <CardDescription className="text-blue-100 text-lg">{recommendedTLevel.description}</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 mb-6">{recommendedTLevel.detailedDescription}</p>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-3 flex items-center">
                        <BookOpen className="h-5 w-5 mr-2 text-blue-600" />
                        What you'll study:
                      </h3>
                      <div className="space-y-2">
                        {recommendedTLevel.subjects.map((subject, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm">{subject}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold mb-3 flex items-center">
                        <Briefcase className="h-5 w-5 mr-2 text-blue-600" />
                        Career opportunities:
                      </h3>
                      <div className="space-y-2">
                        {recommendedTLevel.careerPaths.map((career, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-blue-500" />
                            <span className="text-sm">{career}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Sample Timetable */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="h-5 w-5 mr-2" />
                    Sample Timetable - {recommendedTLevel.timetable.day}
                  </CardTitle>
                  <CardDescription>Here's what a typical day might look like</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recommendedTLevel.timetable.sessions.map((session, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <Badge variant="outline" className="font-mono">
                            {session.time}
                          </Badge>
                          <div>
                            <p className="font-medium">{session.subject}</p>
                            <p className="text-sm text-gray-500">{session.type}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Detailed Information */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Entry Requirements</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {recommendedTLevel.entryRequirements.map((req, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                          <span className="text-sm">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Progression Routes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {recommendedTLevel.progressionRoutes.map((route, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <ArrowRight className="h-4 w-4 text-blue-500 mt-0.5" />
                          <span className="text-sm">{route}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Key Facts */}
              <Card>
                <CardHeader>
                  <CardTitle>Key Facts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="font-medium text-sm text-gray-600">Duration</p>
                    <p className="text-lg">{recommendedTLevel.keyFacts.duration}</p>
                  </div>
                  <div>
                    <p className="font-medium text-sm text-gray-600">Work Placement</p>
                    <p className="text-lg">{recommendedTLevel.keyFacts.workPlacement}</p>
                  </div>
                  <div>
                    <p className="font-medium text-sm text-gray-600">Assessment</p>
                    <p className="text-sm">{recommendedTLevel.keyFacts.assessment}</p>
                  </div>
                  <div>
                    <p className="font-medium text-sm text-gray-600">Equivalency</p>
                    <p className="text-lg font-semibold text-blue-600">{recommendedTLevel.keyFacts.equivalency}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Certificate Button */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    Achievement Unlocked!
                  </CardTitle>
                  <CardDescription>Claim your T-Level Explorer badge</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button onClick={() => setShowCertificate(true)} className="w-full bg-purple-600 hover:bg-purple-700">
                    <Award className="h-4 w-4 mr-2" />
                    Claim Badge
                  </Button>
                </CardContent>
              </Card>

              {/* Email signup */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Mail className="h-5 w-5 mr-2" />
                    Get More Information
                  </CardTitle>
                  <CardDescription>Receive detailed information about this T-level and local providers</CardDescription>
                </CardHeader>
                <CardContent>
                  {!emailSent ? (
                    <div className="space-y-4">
                      <Input
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      <Button onClick={sendEmail} disabled={!email} className="w-full">
                        Send Info
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-green-600 mb-2">Information Sent!</h3>
                      <p className="text-sm text-gray-600">
                        Check your email for detailed information about {recommendedTLevel.name}.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!currentQuestion) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Discover Your Perfect T-Level</h1>
          <p className="text-xl text-gray-600 mb-6">
            Answer a few questions to get personalized recommendations for your future
          </p>
          <Progress value={progress} className="w-full" />
          <p className="text-sm text-gray-500 mt-2">Question {currentQuestionIndex + 1} of approximately 10</p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">{currentQuestion.text}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {currentQuestion.type === "radio" && (
              <RadioGroup value={getCurrentAnswer() as string} onValueChange={handleAnswer} className="space-y-3">
                {currentQuestion.options?.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <RadioGroupItem value={option.key} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="text-base cursor-pointer">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            )}

            {currentQuestion.type === "checkbox" && (
              <div className="space-y-3">
                {currentQuestion.options?.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Checkbox
                      id={`checkbox-${index}`}
                      checked={
                        Array.isArray(getCurrentAnswer()) && (getCurrentAnswer() as string[]).includes(option.key)
                      }
                      onCheckedChange={(checked) => {
                        const currentAnswers = Array.isArray(getCurrentAnswer()) ? (getCurrentAnswer() as string[]) : []
                        if (checked) {
                          handleAnswer([...currentAnswers, option.key])
                        } else {
                          handleAnswer(currentAnswers.filter((a) => a !== option.key))
                        }
                      }}
                    />
                    <Label htmlFor={`checkbox-${index}`} className="text-base cursor-pointer">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={prevQuestion}
            disabled={currentQuestionIndex === 0}
            className="flex items-center space-x-2 bg-transparent"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Previous</span>
          </Button>

          <Button
            onClick={nextQuestion}
            disabled={
              !getCurrentAnswer() ||
              (Array.isArray(getCurrentAnswer()) && (getCurrentAnswer() as string[]).length === 0)
            }
            className="flex items-center space-x-2"
          >
            <span>Next</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
