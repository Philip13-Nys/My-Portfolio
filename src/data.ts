import virtualityPreview from "./assets/virtuality-preview.png";
import oracleCertificate from "./assets/oracle-java-fundamentals.png";
import sapCertificate from "./assets/sap-global-bike-participation.png";
import divingResortPreview from "./assets/diving-resort-preview.png";
import awsAcademyCertificate from "./assets/aws-academy-cloud-foundations-certificate.png";

export const profile = {
  name: "Philip Miguel",
  role: "Web Developer",
  location: "Oriental Mindoro, Philippines",
  email: "philipmiguel246@gmail.com",
  linkedin: "https://www.linkedin.com/in/philip-nyson-miguel-9127a22ab/",
  github: "https://github.com/Philip13-Nys",
  intro:
    "Web Developer with an interest in gaming and technology. I’m building thoughtful digital experiences and growing my skills through hands-on work.",
  about:
    "I’m Philip Miguel, a Web Developer interested in technology and gaming. I’m building my web development skills and exploring how design and code can make digital experiences more useful.",
  availability: "[Availability status]",
};

export const education = [
  {
    level: "College",
    school: "STI College Batangas",
    period: "2025–Present",
  },
  {
    level: "Senior High School",
    school: "Leuteboro National Highschool",
    period: "2021–2023",
  },
  {
    level: "Junior High School",
    school: "Leuteboro National Highschool",
    period: "2017–2021",
  },
  {
    level: "Elementary",
    school: "Papandayan Elementary School",
    period: "2016–2017",
  },
];

export const skills = [
  {
    category: "DEVELOPMENT",
    items: ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
  },
  {
    category: "WEB TOOLS",
    items: ["Vite", "Tailwind CSS", "Figma"],
  },
  {
    category: "CREATIVE & DATA",
    items: ["Blender", "SQLite"],
  },
];

export const projects = [
  {
    number: "01",
    title: "Virtuality",
    type: "Internship discovery website",
    description:
      "A website designed to help people find internships with ease.",
    tags: ["Web app", "[CSS, HTML, JavaScript]"],
    href: "https://philip13-nys.github.io/Virtuality_website/",
    art: "peach",
    image: virtualityPreview,
  },
  {
    number: "02",
    title: "Sabang Beach and Diving Resort",
    type: "Resort booking website",
    description:
      "Online Booking System for Diving Resort with Customer AI-Assistance, designed to provide customers with a convenient and efficient way tomake reservations and access resort services online",
    tags: [
      "Resort booking",
      "[TypeScript, Tailwind CSS, HTML, React, Vite, Firebase]",
    ],
    href: "https://diving-resort.web.app/",
    art: "lavender",
    image: divingResortPreview,
  },
  {
    number: "03",
    title: "[####]",
    type: "[####]",
    description: "[####]",
    tags: ["[####]", "[###]"],
    href: "#contact",
    art: "mint",
  },
];

export const experience = [
  {
    role: "[####]",
    organization: "[####]",
    period: "[####]",
    detail: "[#####]",
  },
];

export const certifications = [
  {
    title: "Java Fundamentals",
    issuer: "Oracle Academy",
    year: "2024",
    image: oracleCertificate,
    href: oracleCertificate,
    credentialUrl: undefined,
  },
  {
    title: "S/4HANA Global Bike modules (SD, MM, PP, FI, CO)",
    issuer: "SAP University Alliances · STI College, Philippines",
    year: "2025",
    image: sapCertificate,
    href: sapCertificate,
    credentialUrl: undefined,
  },
  {
    title: "AWS Academy Graduate - Cloud Foundations - Training Badge",
    issuer: "AWS Academy",
    year: "2026",
    image: awsAcademyCertificate,
    href: awsAcademyCertificate,
    details: "20 hours · Issued December 12, 2026",
    credentialUrl:
      "https://www.credly.com/badges/2235e688-13a6-4e33-a18f-3fc1c5bddd6f/print",
  },
];
