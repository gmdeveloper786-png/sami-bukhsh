export type Certification = {
  title: string;
  issuer: string;
  image: string;
  width: number;
  height: number;
  note?: string;
};

export const certifications: Certification[] = [
  { title: "Life Coaching Certification", issuer: "Possibilities", image: "/images/certificates/life-coaching.webp", width: 795, height: 1145 },
  { title: "Train the Trainer", issuer: "Cambridge Assessment English", image: "/images/certificates/cambridge-english-train-the-trainer.webp", width: 550, height: 795 },
  { title: "Power Talking", issuer: "Institute of Business Administration (IBA), Karachi", image: "/images/certificates/power-talking-iba.webp", width: 770, height: 620 },
  { title: "Training of Trainers", issuer: "School of Leadership", image: "/images/certificates/training-of-trainers.webp", width: 790, height: 480 },
  { title: "Train the Young Trainer", issuer: "School of Leadership", image: "/images/certificates/train-the-young-trainer.webp", width: 560, height: 780 },
  { title: "Diploma in English", issuer: "The Linguistic Centre", image: "/images/certificates/diploma-in-english.webp", width: 800, height: 635 },
  { title: "Advanced English", issuer: "Berlitz Language Center", image: "/images/certificates/berlitz-advanced-english.webp", width: 810, height: 1145 },
  { title: "Thinking Skills Workshop", issuer: "Eiwan Developments", image: "/images/certificates/thinking-skills.webp", width: 790, height: 1145 },
  { title: "Certificate of Appreciation", issuer: "Faizan Online Academy", image: "/images/certificates/appreciation-foa.webp", width: 815, height: 1145 },
  { title: "Pakistan Day Participation", issuer: "Focus Learning & Development, Pakistan", image: "/images/certificates/facebook/focus-pakistan-day.jpg", width: 1080, height: 778 },
  { title: "Critical Thinking Guest Speaker", issuer: "National University of Modern Languages, Karachi", image: "/images/certificates/facebook/numl-critical-thinking.jpg", width: 2048, height: 1374 },
  { title: "Exploring Teaching Strategies", issuer: "Oxford University Press", image: "/images/certificates/facebook/oxford-teaching-strategies.jpg", width: 475, height: 594 },
  { title: "Maximising Learning Standards", issuer: "Oxford University Press", image: "/images/certificates/facebook/oxford-learning-standards.jpg", width: 475, height: 595 },
  { title: "Managing Virtual Classes", issuer: "Oxford University Press", image: "/images/certificates/facebook/oxford-virtual-classes.jpg", width: 474, height: 594 },
  { title: "Leadership & Service Appreciation", issuer: "Skills Enhancement Programme, FGRF", image: "/images/certificates/facebook/fgrf-appreciation-2025.jpg", width: 1350, height: 1027 },
  { title: "Communication & Leadership Appreciation", issuer: "Toastmasters International", image: "/images/certificates/facebook/toastmasters-appreciation.jpg", width: 720, height: 805 },
];
