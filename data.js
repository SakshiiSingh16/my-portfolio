/* ============================================================
   सारा content यहीं से आता है. Text बदलना हो तो सिर्फ़ इस file को edit करो.
   Empty string ("") वाला link page पर अपने आप छुप जाता है.
   ============================================================ */
const D = {
  name: "Sakshi Kumari",
  status: "Open to entry-level software development roles",
  tagline: "Computer Science & Engineering student who builds with Python, Java and SQL, and a Smart India Hackathon 2025 Grand Finale participant.",
  about: "I am a B.Tech student in Computer Science & Engineering at Dr. B.C. Roy Engineering College, Durgapur, with a Diploma in Computer Science & Technology from Women's Polytechnic, Kolkata. I enjoy solving problems, working in teams and learning new things quickly, and I am currently exploring AI and Machine Learning.",

  email: "singhsakshi1335@gmail.com",
  phone: "+91 7384547705",
  location: "Durgapur, Paschim Bardhaman, West Bengal, India",
  resume: "Sakshi_Kumari_Resume.pdf",   // PDF को index.html वाले folder में इसी नाम से रखो
  links: [
    ["LinkedIn", "https://www.linkedin.com/in/sakshi-kumari-96b045335/"],
    ["GitHub", ""]                      // अपना GitHub profile link यहाँ डालो
  ],

  facts: [
    ["Graduating", "2027"],
    ["Hackathon", "SIH 2025 Grand Finale"],
    ["Core languages", "Python, Java, C"],
    ["Certifications", "5"]
  ],

  projects: [
    {
      t: "Smart Rail-Tracking and Anti-Collision System",
      kind: "Smart India Hackathon 2025 · Grand Finale",
      c: "Hackathon",
      d: "Reached the finalist stage of Smart India Hackathon 2025. Contributed to an intelligent railway safety solution aimed at reducing collision risks, took part in identifying the problem, developing ideas and designing potential technical solutions, and collaborated with the team throughout.",
      g: [
        ["My role", ["Problem identification", "Idea development", "Technical solution design"]],
        ["Strengths used", ["Teamwork", "Problem solving"]]
      ],
      url: "", lb: "View on GitHub"
    },
    {
      t: "Library Management System",
      kind: "B.Tech academic project",
      c: "Academic",
      d: "An academic system to organize and manage library-related information. Python handles the application logic, SQL stores and manages the data, and HTML and PHP support the web-based interface and functionality.",
      g: [
        ["Languages", ["Python", "SQL", "HTML", "PHP"]],
        ["Concepts applied", ["Database management", "Programming fundamentals"]]
      ],
      url: "", lb: "View on GitHub"
    },
    {
      t: "Hospital Management System",
      kind: "Diploma academic project",
      c: "Academic",
      d: "An academic system to manage and organize basic hospital-related information. SQL is used for database management, C programming concepts for the system logic, and HTML with PHP for the basic web interface.",
      g: [
        ["Languages", ["SQL", "PHP", "C", "HTML"]],
        ["Concepts applied", ["Database organization", "Logic building"]]
      ],
      url: "", lb: "View on GitHub"
    }
  ],

  skills: [
    ["Programming", ["Python", "Java", "C"]],
    ["Web", ["HTML", "PHP"]],
    ["Database", ["SQL"]],
    ["AI & ML", ["Basic knowledge of Artificial Intelligence and Machine Learning"]],
    ["Core skills", ["Problem Solving", "OOP Fundamentals"]],
    ["Tools", ["MS Office"]],
    ["Soft skills", ["Quick Learner", "Teamwork and Collaboration", "Communication", "Time Management", "Adaptability"]],
    ["Languages", ["English", "Hindi", "Bengali"]]
  ],

  certs: [
    { when: "2025", t: "Smart India Hackathon (SIH) 2025", org: "Grand Finale Participation Certificate" },
    { when: "2026", t: "MSME Entrepreneurship-cum-Skill Development Programme (E-SDP)", org: "Artificial Intelligence and Machine Learning" },
    { when: "2026", t: "IgniteX 2.0", org: "Certificate of Participation, IMI Kolkata" },
    { when: "Forage", t: "JPMorgan Chase & Co.", org: "Software Engineering Job Simulation" },
    { when: "Google", t: "Google Gemini Certification", org: "" }
  ],

  edu: [
    { when: "Exp. 2027", t: "B.Tech, Computer Science & Engineering", org: "Dr. B.C. Roy Engineering College, Durgapur", extra: "CGPA 7.0 / 10" },
    { when: "2021 – 2024", t: "Diploma in Computer Science & Technology", org: "Women's Polytechnic, Kolkata", extra: "67%" },
    { when: "", t: "CBSE Class X", org: "", extra: "76%" }
  ]
};
