export type Service = {
  slug: string;
  title: string;
  icon: "compass" | "presentation" | "mic" | "messages" | "book" | "users";
  shortDescription: string;
  audience: string;
  problems: string[];
  outcomes: string[];
  delivery: string[];
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    position?: string;
  };
};

export const services: Service[] = [
  {
    slug: "life-coaching",
    title: "Life Coaching",
    icon: "compass",
    shortDescription: "Structured, personal conversations for clearer goals, stronger confidence, and purposeful action.",
    audience: "Individuals navigating personal or professional goals, decisions, transitions, or communication challenges.",
    problems: ["Unclear priorities", "Low confidence in decision-making", "Difficulty turning goals into consistent action"],
    outcomes: ["Clearer goals", "A practical action framework", "Greater self-awareness and accountability"],
    delivery: ["One-to-one coaching", "Goal-focused sessions", "On-request packages"],
    image: { src: "/images/facebook-selected/leadership-at-work.jpg", alt: "Sami Bukhsh in a professional coaching and leadership setting", width: 2048, height: 1444, position: "50% 42%" },
  },
  {
    slug: "training-development",
    title: "Training & Professional Development",
    icon: "presentation",
    shortDescription: "Practical learning experiences for communication, leadership, and workplace capability.",
    audience: "Organisations, institutions, teams, educators, and early- to mid-career professionals.",
    problems: ["Communication gaps", "Inconsistent professional skills", "A need for structured staff development"],
    outcomes: ["Stronger communication habits", "More confident professional practice", "Shared frameworks teams can apply"],
    delivery: ["Workshops", "In-house training", "Multi-session programmes"],
    image: { src: "/images/facebook-selected/classroom-training-wide.jpg", alt: "Sami Bukhsh leading an in-person classroom training session", width: 1280, height: 960, position: "50% 44%" },
  },
  {
    slug: "public-speaking",
    title: "Public Speaking",
    icon: "mic",
    shortDescription: "Speaking, presentation, and storytelling support built around clarity, structure, and delivery.",
    audience: "Professionals, students, educators, trainers, and teams preparing to present ideas in public.",
    problems: ["Presentation anxiety", "Unstructured messages", "Weak speech delivery or audience connection"],
    outcomes: ["Clearer message structure", "More confident delivery", "Improved use of stories and supporting ideas"],
    delivery: ["Keynotes", "Interactive workshops", "Speaking-skills programmes"],
    image: { src: "/images/facebook-selected/public-speaking-keynote.jpg", alt: "Sami Bukhsh speaking to an audience with a handheld microphone", width: 1500, height: 1000, position: "50% 34%" },
  },
  {
    slug: "english-communication",
    title: "English Language & Communication",
    icon: "messages",
    shortDescription: "Language development for clearer speaking, writing, presentation, and professional interaction.",
    audience: "Learners, students, professionals, educators, and organisations seeking practical English development.",
    problems: ["Limited fluency or vocabulary", "Unclear writing", "Difficulty speaking in professional settings"],
    outcomes: ["Clearer spoken and written English", "Greater presentation confidence", "More effective professional communication"],
    delivery: ["Classes", "Workshops", "Institutional programmes"],
    image: { src: "/images/facebook-selected/facilitation-direction.jpg", alt: "Sami Bukhsh facilitating a language and communication activity beside a flip chart", width: 2048, height: 1536, position: "50% 42%" },
  },
  {
    slug: "curriculum-content",
    title: "Curriculum & Content Development",
    icon: "book",
    shortDescription: "Thoughtful educational content, curriculum, teaching guides, and editorial support.",
    audience: "Schools, education teams, publishers, training organisations, and subject specialists.",
    problems: ["Unstructured learning material", "Content that needs editorial refinement", "Curriculum-content alignment"],
    outcomes: ["Clearer learning architecture", "Polished educational writing", "Materials shaped for audience and purpose"],
    delivery: ["Curriculum projects", "Textbook and guide development", "Editing, proofreading, and translation"],
    image: { src: "/images/facebook-selected/workshop-facilitation.jpg", alt: "Sami Bukhsh presenting structured learning material during a workshop", width: 1152, height: 864, position: "50% 38%" },
  },
  {
    slug: "mentorship-leadership",
    title: "Mentorship & Leadership Development",
    icon: "users",
    shortDescription: "Development support for educators, trainers, and emerging leaders responsible for people and learning.",
    audience: "Aspiring trainers, educators, team leads, and professionals moving into greater responsibility.",
    problems: ["Transitioning into leadership", "Facilitating people and learning", "Building a confident professional voice"],
    outcomes: ["More intentional leadership", "Stronger facilitation practice", "A clearer development pathway"],
    delivery: ["Mentoring", "Trainer development", "Leadership workshops"],
    image: { src: "/images/facebook-selected/training-community.jpg", alt: "Sami Bukhsh with a professional learning community after a training session", width: 1280, height: 960, position: "50% 48%" },
  },
];
