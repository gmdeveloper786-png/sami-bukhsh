export type ProgrammeStatus = "available" | "on-request" | "historical" | "unconfirmed";

export type Programme = {
  slug: string;
  title: string;
  shortDescription: string;
  description?: string;
  topics: string[];
  audience?: string[];
  format?: string[];
  duration?: string;
  status: ProgrammeStatus;
  featured: boolean;
};

export const programmes: Programme[] = [
  {
    slug: "public-speaking",
    title: "Public Speaking Programme",
    shortDescription: "A structured introduction to preparing ideas, shaping speeches, and delivering them with clarity.",
    description: "Historically presented as Power Speaking, this programme focuses on the practical craft behind confident public communication.",
    topics: ["Presentation skills", "Writing and telling stories", "Crafting effective speeches", "Speech delivery"],
    audience: ["Students", "Professionals", "Aspiring speakers"],
    status: "unconfirmed",
    featured: true,
  },
  {
    slug: "train-the-trainer",
    title: "Train the Trainer",
    shortDescription: "Trainer development for people who design, facilitate, or improve learning experiences.",
    topics: ["Training design", "Facilitation", "Communication", "Learner engagement", "Feedback"],
    audience: ["Aspiring trainers", "Working trainers", "Educators"],
    status: "unconfirmed",
    featured: true,
  },
  {
    slug: "teacher-training",
    title: "Teacher Training Programme",
    shortDescription: "Practical development for English-language educators across core language skills.",
    topics: ["Grammar", "Reading", "Writing", "Listening", "Speaking", "Vocabulary"],
    audience: ["English teachers", "New educators", "Academic teams"],
    status: "unconfirmed",
    featured: true,
  },
  {
    slug: "english-language",
    title: "English Language Programme",
    shortDescription: "A historical programme format for structured English language and communication development.",
    topics: ["Spoken English", "Reading", "Writing", "Vocabulary", "Professional communication"],
    audience: ["Learners", "Students", "Professionals"],
    status: "historical",
    featured: false,
  },
  {
    slug: "art-of-storytelling",
    title: "The Art of Storytelling",
    shortDescription: "A focused programme exploring how stories create structure, meaning, and audience connection.",
    topics: ["Story structure", "Audience connection", "Narrative clarity", "Spoken delivery"],
    audience: ["Speakers", "Trainers", "Educators", "Professionals"],
    status: "unconfirmed",
    featured: true,
  },
];

export const programmeStatusLabels: Record<ProgrammeStatus, string> = {
  available: "Available",
  "on-request": "On request",
  historical: "Historical programme",
  unconfirmed: "Programme",
};
