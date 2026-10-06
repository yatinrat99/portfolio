// ------------------------------------------------------------------
// HOW TO ADD A PROJECT
// Copy any object below, paste it at the end of the array and edit it.
// No UI file needs to change.
//
// - `description` can be a plain string, or { en: "...", mr: "..." }
//   to show a different text per language.
// - `image` is a path inside the `public/projects/` folder,
//   e.g. "/projects/project1.jpg". If the file is missing, a clean
//   placeholder is shown instead.
// - Use "#" or "" for a link you don't have yet; that button is shown
//   dimmed and inactive until you add the real URL.
// ------------------------------------------------------------------

const projects = [
  {
    title: "AI Mock Interview Platform",
    description: {
      en: "An AI-powered platform that generates role-based interview questions, records answers and gives instant feedback to help candidates practise with confidence.",
      mr: "भूमिकेनुसार मुलाखतीचे प्रश्न तयार करणारे, उत्तरे नोंदवणारे आणि त्वरित अभिप्राय देणारे AI-आधारित प्लॅटफॉर्म, ज्यामुळे उमेदवारांना आत्मविश्वासाने सराव करता येतो.",
    },
    image: "/projects/ai-mock-interview.jpg",
    technologies: [
      "React",
      "Next.js",
      "Tailwind",
      "Clerk",
      "Drizzle",
      "PostgreSQL",
      "Gemini API",
    ],
    liveLink: "#",
    githubLink: "#",
  },
  {
    title: "MERN Job Portal",
    description: {
      en: "A full stack job portal where recruiters post openings and candidates search, apply and track applications, secured with JWT authentication.",
      mr: "रिक्रुटर्स नोकरीच्या जागा प्रसिद्ध करतात आणि उमेदवार शोधतात, अर्ज करतात व अर्जांचा मागोवा घेतात असे फुल स्टॅक जॉब पोर्टल, JWT ऑथेंटिकेशनसह सुरक्षित.",
    },
    image: "/projects/mern-job-portal.jpg",
    technologies: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    liveLink: "#",
    githubLink: "#",
  },
  {
    title: "PharmaConnect",
    description: {
      en: "A healthcare web app that connects customers with pharmacies and uses AI APIs to make medicine information easier to understand.",
      mr: "ग्राहकांना फार्मसीशी जोडणारे आणि औषधांची माहिती सोपी करण्यासाठी AI APIs वापरणारे हेल्थकेअर वेब अ‍ॅप.",
    },
    image: "/projects/pharmaconnect.jpg",
    technologies: ["React", "Node.js", "MongoDB", "AI APIs"],
    liveLink: "#",
    githubLink: "#",
  },
];

export default projects;
