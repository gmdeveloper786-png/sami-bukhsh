export type GalleryCategory = "Training" | "Public Speaking" | "Recognition" | "Judging" | "Facilitation";

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  category: GalleryCategory;
  width: number;
  height: number;
  event?: string;
  organization?: string;
  location?: string;
  year?: string;
  position?: string;
};

export const gallery: GalleryItem[] = [
  { src: "/images/facebook-selected/public-speaking-keynote.jpg", alt: "Sami Bukhsh speaking to an audience with a handheld microphone", title: "Ideas delivered with clarity", category: "Public Speaking", width: 1500, height: 1000 },
  { src: "/images/facebook-selected/coaching-certification.jpg", alt: "Sami Bukhsh receiving a framed professional coaching certificate", title: "Professional coaching recognition", category: "Recognition", width: 985, height: 1280, position: "50% 34%" },
  { src: "/images/facebook-selected/sep-podium.jpg", alt: "Sami Bukhsh speaking from a Skills Enhancement Programme podium", title: "Speaking from the podium", category: "Public Speaking", width: 960, height: 1280, position: "50% 36%" },
  { src: "/images/facebook-selected/judge-panel.jpg", alt: "Sami Bukhsh seated on a judging panel at an English speech event", title: "Listening with a judge's eye", category: "Judging", width: 1600, height: 1068 },
  { src: "/images/facebook-selected/workshop-facilitation.jpg", alt: "Sami Bukhsh facilitating a workshop beside a display and whiteboard", title: "Workshop facilitation", category: "Facilitation", width: 1152, height: 864 },
  { src: "/images/facebook-selected/classroom-training-wide.jpg", alt: "Sami Bukhsh leading a classroom training session with an engaged audience", title: "Learning in the room", category: "Training", width: 1280, height: 960, position: "50% 45%" },
  { src: "/images/facebook-selected/public-speaking-closeup.jpg", alt: "Close view of Sami Bukhsh speaking during a professional session", title: "Audience connection", category: "Public Speaking", width: 1600, height: 1066 },
  { src: "/images/facebook-selected/facilitation-direction.jpg", alt: "Sami Bukhsh facilitating an activity beside a flip chart", title: "Direction through dialogue", category: "Facilitation", width: 2048, height: 1536 },
  { src: "/images/facebook-selected/classroom-engagement.jpg", alt: "Sami Bukhsh engaging learners during a classroom session", title: "Learner engagement", category: "Training", width: 1280, height: 960 },
  { src: "/images/facebook-selected/training-community.jpg", alt: "Sami Bukhsh with participants after a professional learning session", title: "A learning community", category: "Training", width: 1280, height: 960 },
  { src: "/images/facebook-selected/public-speaking-session.jpg", alt: "Sami Bukhsh presenting during an indoor public-speaking session", title: "Speaking in practice", category: "Public Speaking", width: 1280, height: 581 },
  { src: "/images/gallery/speech-contest-judges.webp", alt: "Sami Bukhsh with judges and participants at a school speech contest", title: "English speech contest", category: "Judging", width: 2290, height: 680, organization: "Board of Secondary Education Karachi", year: "2024" },
  { src: "/images/gallery/outdoor-training.webp", alt: "Sami Bukhsh facilitating an outdoor group training exercise", title: "Outdoor facilitation", category: "Training", width: 1080, height: 486 },
  { src: "/images/gallery/facilitation-session.webp", alt: "Sami Bukhsh presenting beside a flip chart during a facilitation session", title: "Facilitation in practice", category: "Facilitation", width: 720, height: 960 },
  { src: "/images/gallery/trainer-recognition.webp", alt: "Sami Bukhsh presenting a recognition award to a programme participant", title: "Recognising progress", category: "Recognition", width: 338, height: 399 },
  { src: "/images/gallery/coaching-award-group.webp", alt: "Life coaching programme participants holding framed awards", title: "Coaching programme recognition", category: "Recognition", width: 2290, height: 770 },
  { src: "/images/gallery/toastmasters-recognition.webp", alt: "Sami Bukhsh receiving a certificate at a Toastmasters event", title: "Speaking recognition", category: "Recognition", width: 600, height: 399 },
];

export const galleryCategories = ["All", "Training", "Public Speaking", "Facilitation", "Recognition", "Judging"] as const;
