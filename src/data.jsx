export const PROFILE = {
  name: "Christos Giamakidis Kiosses",
  tagline:
    "IT Specialist · Applied Informatics graduate · Thessaloniki, Greece",
};

export const PROFILE_PHOTO = `${import.meta.env.BASE_URL}profile.jpg`;
export const CV_PDF = `${import.meta.env.BASE_URL}cv.pdf`;

export const BOOT = [
  <h1 className="text-xl font-bold leading-tight text-[#00F0FF] sm:text-2xl">
    {PROFILE.name}
  </h1>,
  <p className="text-[#27c93f]">{PROFILE.tagline}</p>,
  <p className="max-w-3xl text-[#6b7a6f]">
    Welcome to my interactive portfolio. Explore my projects, skills, experience
    and many more things about me, through the terminal.
  </p>,
  <p className="mt-2">
    Type <span className="font-bold text-[#00F0FF]">help</span> to get started.
  </p>,
];

export const COMMAND_LIST = [
  ["about", "who I am"],
  ["skills", "technical stack"],
  ["projects", "things I built"],
  ["experience", "work history"],
  ["education", "university & school"],
  ["languages", "spoken languages"],
  ["extras", "beyond the keyboard"],
  ["contact", "reach me & links"],
  ["cv", "download my CV (PDF)"],
  ["help", "list commands"],
  ["clear", "clean the screen"],
];

export const skillGroups = [
  {
    label: "Programming & Development",
    items: [
      "Java",
      "JavaScript",
      "Python",
      "SQL",
      "R",
      "Power BI",
      "HTML",
      "CSS",
      "React",
      "Next.js",
    ],
  },
  {
    label: "IT Infrastructure & Networking",
    items: [
      "Windows Server",
      "Active Directory",
      "TCP/IP",
      "VLANs",
      "Routing & Switching",
      "Firewalls",
      "Virtualization",
      "Storage Servers",
      "IT Troubleshooting",
      "Technical Support",
    ],
  },
  {
    label: "Broadcast & Media Technologies",
    items: [
      "AVIWEST",
      "AirBox",
      "TriCaster",
      "Blackmagic Design",
      "AutoCue",
      "Jazler",
      "DAB",
      "Vorsis",
      "Broadcast Systems Integration",
    ],
  },
  {
    label: "Professional Skills",
    items: [
      "Project Management",
      "Problem Solving",
      "Stakeholder Communication",
      "Team Collaboration",
    ],
  },
];

export const projects = [
  {
    title: "Public Service Information Chatbot",
    url: "https://chrisgiamakidis.github.io/Chatbot/",
    linkLabel: "Live Demo",
    desc: "Designed and developed a chatbot using Python and Rasa to provide automated information and support for public service procedures. Implemented conversational flows, intent classification and user-oriented responses based on real-world governmental processes.",
    tech: "Python, Rasa, NLP, Conversational AI",
  },
  {
    title: "Meals Community",
    url: "https://mealcrafts.vercel.app/",
    linkLabel: "Visit Website",
    desc: "Built a full-stack web application using Next.js focused on meal sharing and community engagement.",
    tech: "Next.js, React, JavaScript, HTML, CSS",
  },
  {
    title: "Data Analytics Portfolio",
    url: "https://connect.posit.cloud/chrisgiamakidis",
    linkLabel: "Connect Cloud",
    desc: "Published multiple data analysis projects utilizing R for statistical analysis, predictive modeling and data visualization. Applied machine learning and analytical techniques to evaluate trends, identify patterns and generate data-driven insights.",
    tech: "R, RStudio, Data Visualization, Statistical Analysis, Machine Learning",
  },
];

export const jobs = [
  {
    role: "IT Specialist | Network & Systems Administration",
    org: "Municipal Corporation of Information, Broadcasting and Communication",
    place: "Thessaloniki, Greece",
    when: "Oct 2026 - present",
    pts: [
      "Configured and maintained IT infrastructure, including Windows Server, Active Directory, network switches, routers, VLANs, firewalls, virtual machines and centralized storage servers.",
      "Supported and maintained professional TV and FM broadcasting infrastructure, working with AVIWEST, AirBox, TriCaster, Blackmagic Design, AutoCue, Jazler, DAB and Vorsis to ensure reliable live production, media workflows and broadcast operations.",
      "Managed and resolved daily IT support tickets submitted by employees, regarding hardware, software, network and technical equipment issues, to minimize downtime and ensure smooth daily operations.",
    ],
  },
  {
    role: "Social Media Manager",
    org: "PO Xirokrinis",
    place: "Thessaloniki, Greece",
    when: "Sep 2023 - present",
    pts: [
      "Managed social media content and digital communication for a volleyball academy.",
      "Developed content strategies and promoted events to strengthen community engagement.",
    ],
  },
  {
    role: "Waiter",
    org: "Dio con Dio",
    when: "Jun 2020 - Sep 2021",
    pts: [
      "Delivered customer service in a fast-paced environment while managing multiple priorities.",
      "Demonstrated professionalism, integrity and effective problem-solving skills.",
    ],
  },
];

export const schools = [
  {
    name: "University of Macedonia, Thessaloniki",
    depgrade: "Applied Informatics (CS), GPA: 8.21/10",
    date: "[Sep 2020 - Nov 2025]",
    act: [
      "Active member of the University Cyber Security Club",
      "Completed specialized University Library seminars on academic research methodologies and information literacy",
      "Finalist of the 22nd Regeneration General Cycle",
    ],
  },
  {
    name: "2nd Experimental High School, Thessaloniki",
    depgrade: "Graduation Grade: 19.9/10",
    date: "[Sep 2017 - Jun 2020]",
    act: [
      "Award recipient, Hellenic Mathematical Society Student Competition",
      "Participant in National School Sports Championships",
      "Participant in European School Twinning Programs",
      "Elected member of the 15-member Student Council",
    ],
  },
];

export const contacts = [
  { label: "location", value: "Thessaloniki, Greece" },
  {
    label: "email",
    value: "xgiamakidis@yahoo.gr",
    href: "mailto:xgiamakidis@yahoo.gr",
  },
  {
    label: "github",
    value: "github.com/ChrisGiamakidis",
    href: "https://github.com/ChrisGiamakidis",
  },
  {
    label: "linkedin",
    value: "linkedin.com/in/christos-giamakidis-kiosses",
    href: "https://www.linkedin.com/in/christos-giamakidis-kiosses/",
  },
];

export const extras = [
  "Completed mandatory Military Service in the Hellenic Armed Forces",
  "Holder of a Category B Driving License",
  "Multiple Gold Medal Winner in Regional Chess Tournaments",
  "Competitive Volleyball Player",
];
