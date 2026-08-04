export interface ExperienceEntry {
  role: string;
  organization: string;
  dates: string;
  bullets: string[];
}

export interface EducationEntry {
  program: string;
  institution: string;
  dates: string;
}

export const resume = {
  name: "Muhammad Danyal",
  title: "Graphic Designer",
  location: "Model Town, Lahore, Pakistan",
  email: "danyalmujtaba2003@gmail.com",
  phone: "+92 316-7971230",
  // Not present on the source resume — add a real profile URL before publishing.
  linkedin: undefined as string | undefined,

  summary:
    "Graphic designer with 4+ years of experience across brand identity, logo design, stationery, and poster design. Focused on understanding audience needs and delivering a consistent brand message through quality, well-considered design work.",

  experience: [
    {
      role: "Senior Graphic Designer",
      organization: "Algorydhem",
      dates: "2022 – 2026",
      bullets: [
        "Create social media graphics, logo and brand identity, posters, and YouTube thumbnails.",
        "Deliver high-quality results under short timelines across a range of client briefs.",
      ],
    },
    {
      role: "Freelance Graphic Designer",
      organization: "Snap Happy Photo Booth",
      dates: "",
      bullets: [
        "Create photo cover art, photo manipulation, vector graphics, and custom props.",
        "Edit slideshow videos using After Effects.",
      ],
    },
  ] satisfies ExperienceEntry[],

  education: [
    {
      program: "BS, Geographical Information System (GIS)",
      institution: "Punjab University (PUCIT), Lahore, Pakistan",
      dates: "2020 – 2024",
    },
  ] satisfies EducationEntry[],

  software: [
    "Adobe Illustrator",
    "Adobe Photoshop",
    "Adobe After Effects",
    "Canva",
    "Blender",
    "Figma",
    "Unreal Engine",
  ],

  skills: [
    "Brand Identity",
    "Logo Design",
    "Poster Design",
    "Print & Stationery",
    "Photo Manipulation",
    "Social Media Design",
  ],

  resumeFile: "/resume.pdf",
};
