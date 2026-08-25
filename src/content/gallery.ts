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
  { src: "/images/facebook-selected/training-purpose-session.jpg", alt: "Sami Bukhsh explaining a training concept beside a projected presentation", title: "Purpose-led learning", category: "Training", width: 2048, height: 1365 },
  { src: "/images/facebook-selected/training-classroom-wide.jpg", alt: "Wide view of Sami Bukhsh leading a classroom training session", title: "Classroom learning in action", category: "Training", width: 2048, height: 1365 },
  { src: "/images/facebook-selected/training-learner-dialogue.jpg", alt: "Sami Bukhsh in dialogue with learners during a professional training session", title: "Dialogue with learners", category: "Training", width: 2048, height: 1365 },
  { src: "/images/facebook-selected/training-instructor-moment.jpg", alt: "Sami Bukhsh teaching from the front of a classroom", title: "Instructor in the room", category: "Training", width: 1200, height: 1600, position: "50% 35%" },
  { src: "/images/facebook-selected/training-with-microphone.jpg", alt: "Sami Bukhsh facilitating a training session with a microphone", title: "Interactive training delivery", category: "Training", width: 1200, height: 1600, position: "50% 36%" },
  { src: "/images/facebook-selected/training-room-perspective.jpg", alt: "Audience view of Sami Bukhsh facilitating a full training room", title: "A room focused on learning", category: "Training", width: 1600, height: 702 },
  { src: "/images/facebook-selected/training-watch-thoughts.jpg", alt: "Sami Bukhsh guiding learners through a reflective training activity", title: "Guided reflection", category: "Training", width: 1536, height: 2048, position: "50% 37%" },
  { src: "/images/facebook-selected/training-one-to-one-feedback.jpg", alt: "Sami Bukhsh giving individual feedback during a training exercise", title: "Feedback in practice", category: "Training", width: 1152, height: 864 },
  { src: "/images/facebook-selected/training-full-class.jpg", alt: "Sami Bukhsh delivering a session to a full classroom", title: "Learning with a full class", category: "Training", width: 2048, height: 1536 },
  { src: "/images/facebook-selected/training-audience-engagement.jpg", alt: "Sami Bukhsh engaging participants during a classroom discussion", title: "Audience participation", category: "Training", width: 2048, height: 1536 },
  { src: "/images/facebook-selected/speaking-audience-room.jpg", alt: "Sami Bukhsh speaking to a seated audience in a professional learning room", title: "Speaking to the room", category: "Public Speaking", width: 1600, height: 726 },
  { src: "/images/facebook-selected/speaking-live-presentation.jpg", alt: "Sami Bukhsh delivering a live presentation beside a display", title: "Live presentation", category: "Public Speaking", width: 1280, height: 581 },
  { src: "/images/facebook-selected/speaking-expressive-delivery.jpg", alt: "Sami Bukhsh using expressive gestures during a speaking session", title: "Expressive delivery", category: "Public Speaking", width: 576, height: 581, position: "50% 35%" },
  { src: "/images/facebook-selected/speaking-speech-contest-podium.jpg", alt: "Sami Bukhsh speaking from the podium at an English speech contest", title: "Speech contest address", category: "Public Speaking", width: 1080, height: 1620, position: "50% 34%" },
  { src: "/images/facebook-selected/speaking-audience-interaction.jpg", alt: "Sami Bukhsh interacting with audience members during a speaking activity", title: "Audience interaction", category: "Public Speaking", width: 960, height: 1280, position: "50% 38%" },
  { src: "/images/facebook-selected/speaking-room-engagement.jpg", alt: "Sami Bukhsh engaging a full room during a public-speaking session", title: "Room engagement", category: "Public Speaking", width: 960, height: 1280, position: "50% 36%" },
  { src: "/images/facebook-selected/speaking-event-podium.jpg", alt: "Sami Bukhsh addressing an audience from an event podium", title: "Event address", category: "Public Speaking", width: 1000, height: 1500, position: "50% 35%" },
  { src: "/images/facebook-selected/speaking-formal-podium.jpg", alt: "Sami Bukhsh delivering a formal speech from a podium", title: "Formal podium delivery", category: "Public Speaking", width: 1153, height: 2048, position: "50% 32%" },
  { src: "/images/facebook-selected/speaking-professional-gesture.jpg", alt: "Sami Bukhsh explaining an idea with an open-hand speaking gesture", title: "Ideas in motion", category: "Public Speaking", width: 1542, height: 2048, position: "50% 37%" },
  { src: "/images/facebook-selected/speaking-professional-closeup.jpg", alt: "Close view of Sami Bukhsh speaking during a professional session", title: "Professional speaking close-up", category: "Public Speaking", width: 1542, height: 2048, position: "50% 36%" },
  { src: "/images/facebook-selected/facilitation-classroom-circle.jpg", alt: "Sami Bukhsh facilitating discussion with participants in a classroom", title: "Facilitated classroom discussion", category: "Facilitation", width: 2048, height: 1536 },
  { src: "/images/facebook-selected/facilitation-room-dialogue.jpg", alt: "Sami Bukhsh guiding a room-based learning dialogue", title: "Guided room dialogue", category: "Facilitation", width: 2048, height: 1536 },
  { src: "/images/facebook-selected/facilitation-guided-session.jpg", alt: "Sami Bukhsh leading participants through a guided session", title: "Guided learning session", category: "Facilitation", width: 2048, height: 1536 },
  { src: "/images/facebook-selected/facilitation-learning-room.jpg", alt: "Wide view of Sami Bukhsh facilitating a professional learning room", title: "Facilitation across the room", category: "Facilitation", width: 2048, height: 1153 },
  { src: "/images/facebook-selected/facilitation-participant-activity.jpg", alt: "Sami Bukhsh supporting participants during an interactive activity", title: "Participant activity", category: "Facilitation", width: 2048, height: 1365 },
  { src: "/images/facebook-selected/facilitation-microphone-dialogue.jpg", alt: "Sami Bukhsh facilitating a dialogue with a handheld microphone", title: "Dialogue-led facilitation", category: "Facilitation", width: 864, height: 1152, position: "50% 38%" },
  { src: "/images/facebook-selected/facilitation-audience-session.jpg", alt: "Sami Bukhsh facilitating a session for a seated audience", title: "Audience-centred session", category: "Facilitation", width: 2048, height: 1153 },
  { src: "/images/facebook-selected/facilitation-concept-explanation.jpg", alt: "Sami Bukhsh explaining a concept during an interactive session", title: "Concept explanation", category: "Facilitation", width: 1536, height: 2048, position: "50% 37%" },
  { src: "/images/facebook-selected/facilitation-reflective-moment.jpg", alt: "Sami Bukhsh pausing for reflection during a facilitated discussion", title: "Reflective facilitation", category: "Facilitation", width: 1536, height: 2048, position: "50% 36%" },
  { src: "/images/facebook-selected/facilitation-participant-conversation.jpg", alt: "Sami Bukhsh in conversation with participants during a facilitated activity", title: "Participant conversation", category: "Facilitation", width: 1536, height: 2048, position: "50% 36%" },
  { src: "/images/facebook-selected/recognition-participant-certificate.jpg", alt: "Sami Bukhsh presenting a certificate to a programme participant", title: "Celebrating participant achievement", category: "Recognition", width: 2048, height: 1536 },
  { src: "/images/facebook-selected/recognition-numl-guest-speaker.jpg", alt: "Sami Bukhsh receiving recognition after a professional speaking engagement", title: "Guest speaker recognition", category: "Recognition", width: 1280, height: 960 },
  { src: "/images/facebook-selected/recognition-appreciation-presentation.jpg", alt: "Sami Bukhsh receiving an appreciation award during a formal presentation", title: "Appreciation for contribution", category: "Recognition", width: 1080, height: 718 },
  { src: "/images/facebook-selected/recognition-classroom-certificate.jpg", alt: "Sami Bukhsh presenting a certificate during a learning programme", title: "Learning milestone recognised", category: "Recognition", width: 864, height: 1152, position: "50% 40%" },
  { src: "/images/facebook-selected/recognition-sep-leadership.jpg", alt: "Sami Bukhsh receiving leadership recognition at a professional event", title: "Leadership recognition", category: "Recognition", width: 2048, height: 1365 },
  { src: "/images/facebook-selected/recognition-speech-contest-honour.jpg", alt: "Sami Bukhsh being honoured at a speech contest event", title: "Speech contest honour", category: "Recognition", width: 1080, height: 720 },
  { src: "/images/facebook-selected/recognition-author-presentation.jpg", alt: "Sami Bukhsh presenting recognition to an author at a professional gathering", title: "Honouring professional contribution", category: "Recognition", width: 1171, height: 1280, position: "50% 40%" },
  { src: "/images/facebook-selected/recognition-professional-award.jpg", alt: "Sami Bukhsh receiving a professional award on stage", title: "Professional achievement", category: "Recognition", width: 1599, height: 899 },
  { src: "/images/facebook-selected/recognition-speech-contest-award.jpg", alt: "Sami Bukhsh receiving an award at a public-speaking event", title: "Public-speaking achievement", category: "Recognition", width: 2048, height: 1365 },
  { src: "/images/facebook-selected/recognition-speaking-certificate.jpg", alt: "Sami Bukhsh holding a certificate after a speaking programme", title: "Speaking certificate", category: "Recognition", width: 1080, height: 720 },
  { src: "/images/facebook-selected/judging-focused-evaluation.jpg", alt: "Sami Bukhsh reviewing an evaluation sheet as a speech competition judge", title: "Focused evaluation", category: "Judging", width: 1066, height: 1600, position: "50% 38%" },
  { src: "/images/facebook-selected/judging-speech-panel-wide.jpg", alt: "Sami Bukhsh seated with fellow judges at an English speech competition", title: "English speech judging panel", category: "Judging", width: 1600, height: 1066 },
  { src: "/images/facebook-selected/judging-officials-group.jpg", alt: "Sami Bukhsh with officials and fellow judges at a student speech event", title: "Judges and event officials", category: "Judging", width: 1600, height: 1068 },
  { src: "/images/facebook-selected/judging-panel-standing.jpg", alt: "Sami Bukhsh standing behind the judges table with fellow panel members", title: "The judging panel", category: "Judging", width: 1600, height: 1068 },
  { src: "/images/facebook-selected/judging-attentive-panelist.jpg", alt: "Sami Bukhsh listening attentively while serving on a competition panel", title: "Attentive assessment", category: "Judging", width: 1600, height: 1068 },
  { src: "/images/facebook-selected/judging-panel-overview.jpg", alt: "Wide view of Sami Bukhsh and fellow judges evaluating a speech competition", title: "Evaluation in progress", category: "Judging", width: 1600, height: 1068 },
  { src: "/images/facebook-selected/judging-score-review.jpg", alt: "Sami Bukhsh reviewing scoring sheets with fellow judges", title: "Reviewing the scores", category: "Judging", width: 1600, height: 1068 },
  { src: "/images/facebook-selected/judging-event-group.jpg", alt: "Sami Bukhsh with judges, officials, and participants at a student speech competition", title: "Speech competition panel", category: "Judging", width: 1600, height: 1068 },
  { src: "/images/facebook-selected/judging-panel-interaction.jpg", alt: "Sami Bukhsh and fellow judges speaking with an event official", title: "Panel discussion", category: "Judging", width: 1600, height: 1068 },
];

export const galleryCategories = ["All", "Training", "Public Speaking", "Facilitation", "Recognition", "Judging"] as const;
