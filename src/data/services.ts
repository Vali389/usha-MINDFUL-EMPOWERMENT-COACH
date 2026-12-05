import {
  Brain,
  Heart,
  Users,
  Mic,
  Palette,
  Briefcase,
  Globe,
  type LucideIcon,
} from "lucide-react";
import serviceMindImg from "../assets/service_mind.jpg";
import serviceWomenImg from "../assets/service_women.jpg";
import serviceYouthImg from "../assets/service_youth.jpg";
import serviceSpeakingImg from "../assets/service_speaking.jpg";
import serviceArtImg from "../assets/service_art.jpg";
import serviceEntrepreneurImg from "../assets/service_entrepreneur.jpg";
import serviceCommunityImg from "../assets/service_community.jpg";

import mindBgImg from "../assets/Mind Empowerment, Meditation & Personal Wellbeing-bg.png";
import womenBgImg from "../assets/Women Empowerment & Emotional Wellbeing-bg.png";
import youthBgImg from "../assets/Child & Teen Development-bg.png";
import speakingBgImg from "../assets/Motivational Speaking & School Training-bg.png";
import artBgImg from "../assets/Art Education & Women Skill Development-bg.png";
import entrepreneurBgImg from "../assets/Women Entrepreneurship & Financial Independence-bg.png";
import communityBgImg from "../assets/Workshops, Seminars & Community Programs-bg.png";

export interface CoreService {
  slug: string;
  num: string;
  cat: "Wellbeing" | "Women" | "Youth" | "Community";
  icon: LucideIcon;
  image: string;
  heroImage: string;
  title: string;
  tagline: string;
  shortDesc: string;
  overviewParagraphs: string[];
  focusTitle: string;
  points: string[];
  approachSummary: string;
  whoIsItFor: string[];
  outcomes: string[];
  formatDetails: {
    mode: string;
    format: string;
    audience: string;
    reach: string;
  };
}

export const CORE_SERVICES: CoreService[] = [
  {
    slug: "mind-empowerment-meditation",
    num: "01",
    cat: "Wellbeing",
    icon: Brain,
    image: serviceMindImg,
    heroImage: mindBgImg,
    title: "Mind Empowerment, Meditation & Personal Wellbeing",
    tagline: "Train Your Mind. Transform Your Life.",
    shortDesc:
      "Personalized one-to-one sessions and guided meditation programs for individuals who want to improve their mental wellbeing, emotional balance, and quality of life.",
    overviewParagraphs: [
      "I conduct personalized one-to-one sessions and guided meditation programs for individuals who want to improve their mental wellbeing, emotional balance and quality of life.",
      "Through guided meditation, mindfulness practices, relaxation techniques, appropriate NLP techniques and personal development activities, I help individuals work towards a calmer mind, better focus, improved emotional awareness, greater confidence, sharper everyday functioning and healthier habits.",
      "My goal is to help individuals move towards a calmer mind and a brighter life.",
    ],
    focusTitle: "Everyday Challenges Addressed",
    points: [
      "Stress, anxiety and excessive overthinking",
      "Lack of focus, concentration and mental clarity",
      "Self-doubt, negative thought patterns and low confidence",
      "Forgetfulness and difficulties with memory",
      "Sleep difficulties and unhealthy sleep routines",
      "Emotional imbalance and mental fatigue",
      "Lack of motivation and inner peace",
    ],
    approachSummary:
      "Combining guided meditation, mindfulness practices, relaxation protocols, NLP reframing, and Neuro Gym conditioning drills tailored to your individual pace.",
    whoIsItFor: [
      "Working professionals experiencing burnout, anxiety, or mental fatigue",
      "Individuals struggling with overthinking, restlessness, or sleep cycle disruption",
      "Anyone seeking sharper memory, sustained focus, and deeper emotional peace",
    ],
    outcomes: [
      "Calmer nervous system and reduced daily anxiety",
      "Improved sleep routine and restorative rest",
      "Greater emotional awareness, clarity, and self-confidence",
      "Healthier everyday habits and sustained inner peace",
    ],
    formatDetails: {
      mode: "Live Online (1:1 & Guided Group Batches)",
      format: "Personalized Coaching + Neuro Gym Meditation Routines",
      audience: "Adults, Professionals & Seniors (Ages 18+)",
      reach: "India · USA · Canada · Singapore · UAE",
    },
  },
  {
    slug: "women-empowerment-wellbeing",
    num: "02",
    cat: "Women",
    icon: Heart,
    image: serviceWomenImg,
    heroImage: womenBgImg,
    title: "Women Empowerment & Emotional Wellbeing",
    tagline: "Helping Women Rediscover Their Identity, Confidence and Inner Strength.",
    shortDesc:
      "Supportive one-to-one sessions, motivational programs, and personal development activities helping women build self-worth, resilience, and independence.",
    overviewParagraphs: [
      "I work with women, particularly homemakers, women experiencing career breaks and aspiring entrepreneurs, to help them rediscover themselves and build a confident, independent future.",
      "Through motivational programs, supportive one-to-one sessions, meditation and personal development activities, I encourage women to work through self-doubt, stress, emotional challenges and difficult life experiences.",
      "I also encourage women experiencing anxiety, low mood and emotional difficulties to seek appropriate professional mental health support wherever needed.",
    ],
    focusTitle: "Core Areas of Empowerment",
    points: [
      "Rediscovering self-worth, personal identity and inner strength",
      "Overcoming self-doubt, stress and emotional challenges",
      "Building confidence, positive thinking and emotional resilience",
      "Support for homemakers and women navigating career breaks",
      "Developing courage to pursue personal and professional goals",
    ],
    approachSummary:
      "Empathetic mentorship blending emotional wellbeing guidance, mindfulness, positive mindset conditioning, and practical goal-setting.",
    whoIsItFor: [
      "Homemakers ready to reconnect with their personal identity and potential",
      "Women returning from career breaks seeking confidence and direction",
      "Aspiring women leaders and entrepreneurs building emotional resilience",
    ],
    outcomes: [
      "Renewed sense of self-worth and personal identity",
      "Stronger emotional resilience during life transitions",
      "Clarity and courage to take action on personal & career goals",
    ],
    formatDetails: {
      mode: "Live Online (1:1 & Women Support Cohorts)",
      format: "Supportive Mentorship, Meditation & Mindset Coaching",
      audience: "Women, Homemakers & Aspiring Leaders (Ages 20+)",
      reach: "Global Online Access",
    },
  },
  {
    slug: "child-teen-development",
    num: "03",
    cat: "Youth",
    icon: Users,
    image: serviceYouthImg,
    heroImage: youthBgImg,
    title: "Child & Teen Development",
    tagline: "Building Focused, Confident and Emotionally Strong Young Minds.",
    shortDesc:
      "One-to-one developmental sessions and interactive group programs helping children and teenagers strengthen focus, memory, study habits, and life skills.",
    overviewParagraphs: [
      "I conduct one-to-one developmental sessions and interactive group programs for children and teenagers to help them improve their focus, concentration, memory, confidence, communication and learning habits.",
      "The sessions use storytelling, activities, games, creative exercises and practical techniques to make learning enjoyable and meaningful.",
    ],
    focusTitle: "Skills & Habits Covered",
    points: [
      "Focus, concentration and memory development",
      "Study skills and time management",
      "Goal setting and motivation",
      "Positive thinking and self-confidence",
      "Emotional intelligence and stress management",
      "Creative thinking and problem-solving",
      "Leadership, communication and life skills",
      "Mindfulness and age-appropriate meditation",
    ],
    approachSummary:
      "Activity-based learning utilizing storytelling, interactive games, creative art exercises, and age-appropriate mindfulness.",
    whoIsItFor: [
      "Children and teenagers ages 5–18 needing better concentration and study habits",
      "Students experiencing exam stress, shyness, or low self-confidence",
      "Young learners looking to sharpen communication, creativity, and leadership",
    ],
    outcomes: [
      "Longer attention span and stronger academic recall",
      "Confident communication and emotional self-regulation",
      "Structured daily study routines and positive mindset",
    ],
    formatDetails: {
      mode: "Live Online Interactive Sessions",
      format: "1:1 Developmental Coaching & Small Age-Grouped Batches",
      audience: "Children & Teenagers (Ages 5–18)",
      reach: "India · USA · Canada · Singapore · Worldwide",
    },
  },
  {
    slug: "motivational-speaking-school-training",
    num: "04",
    cat: "Youth",
    icon: Mic,
    image: serviceSpeakingImg,
    heroImage: speakingBgImg,
    title: "Motivational Speaking & School Training",
    tagline: "Inspiring Young Minds to Dream, Believe and Achieve.",
    shortDesc:
      "Interactive motivational sessions, seminars, and workshops for schools, colleges, and educational institutions.",
    overviewParagraphs: [
      "I conduct motivational sessions, seminars and workshops in schools, colleges and educational institutions.",
      "I address important topics such as motivation, goal setting, time management, self-confidence, leadership, creative thinking, stress management, emotional intelligence, study skills, child safety and cyber safety.",
      "My sessions are interactive and activity-oriented, helping students understand concepts through real-life examples, stories, demonstrations and participation.",
    ],
    focusTitle: "Keynote & Workshop Topics",
    points: [
      "Motivation, goal setting and time management",
      "Self-confidence, leadership and creative thinking",
      "Stress management and emotional intelligence",
      "Effective study skills and exam readiness",
      "Child safety and cyber safety awareness",
      "Interactive real-life stories, demonstrations and participation",
    ],
    approachSummary:
      "High-energy, IMPACT-Certified keynote delivery packed with real-world stories, student participation, and memorable demonstrations.",
    whoIsItFor: [
      "Schools, junior colleges, and degree institutions",
      "Student leadership summits, annual day events, and faculty orientations",
      "Educational trusts seeking holistic life-skill & safety seminars",
    ],
    outcomes: [
      "Inspired, goal-oriented student mindset",
      "Practical awareness of cyber safety and emotional balance",
      "Stronger classroom engagement and student confidence",
    ],
    formatDetails: {
      mode: "On-Campus Seminars & Live Virtual Assemblies",
      format: "Interactive Keynotes, Workshops & Faculty Sessions",
      audience: "Schools, Colleges & Educational Institutions",
      reach: "Hyderabad, India & International Virtual Events",
    },
  },
  {
    slug: "art-education-skill-development",
    num: "05",
    cat: "Women",
    icon: Palette,
    image: serviceArtImg,
    heroImage: artBgImg,
    title: "Art Education & Women Skill Development",
    tagline: "Turning Creativity into Skills and Skills into Income.",
    shortDesc:
      "Structured fine arts and creative skill-development courses for women and children — from foundational drawing to professional art trainer certification.",
    overviewParagraphs: [
      "With my experience in fine arts and art education, I provide structured art and creative skill-development courses for women and children.",
      "Programs include drawing, pencil shading, sketching, watercolour, acrylic painting, poster colours, Indian traditional art forms, mandala art, creative arts and crafts, and handwriting improvement.",
      "For women, these courses go beyond learning an art form. They create opportunities to develop professional skills, conduct workshops, become art trainers and explore income-generating opportunities.",
    ],
    focusTitle: "Mediums & Career Modules Covered",
    points: [
      "Drawing, pencil shading and realistic sketching",
      "Watercolour, acrylic painting and poster colours",
      "Indian traditional art forms and mandala art",
      "Creative arts, crafts and handwriting improvement",
      "Professional art teaching skills to conduct workshops & classes",
      "Income-generating pathways for women art trainers",
    ],
    approachSummary:
      "Progressive 3-level training (Basic, Intermediate, Advance) plus flexible weekly online art plans for ages 5+ to elders.",
    whoIsItFor: [
      "Women & men (20+) aspiring to launch an art teaching career from home",
      "Children, teens & elders (ages 5+) learning art for joy and skill growth",
      "Hobbyists ready to master multiple fine art mediums professionally",
    ],
    outcomes: [
      "Mastery across graphite, pastel, watercolor, gouache, and acrylics",
      "Confidence to teach online/offline art batches independently",
      "Creative fulfillment and sustainable skill-based income potential",
    ],
    formatDetails: {
      mode: "Live Online Practical Studio Sessions",
      format: "3-Tier Career Training + 1–4 Classes/Week Art Batches",
      audience: "Women (20+), Children (5+) & Elders",
      reach: "India · USA · Canada · Singapore & Worldwide",
    },
  },
  {
    slug: "women-entrepreneurship-independence",
    num: "06",
    cat: "Women",
    icon: Briefcase,
    image: serviceEntrepreneurImg,
    heroImage: entrepreneurBgImg,
    title: "Women Entrepreneurship & Financial Independence",
    tagline: "Transforming Talents into Opportunities and Skills into Income.",
    shortDesc:
      "Practical training motivating women to identify hidden talents, launch home-based businesses, build personal brands, and participate in Business Expos.",
    overviewParagraphs: [
      "I motivate and train women to identify their hidden talents, develop practical skills and explore entrepreneurship.",
      "Through workshops and training programs, BUSINESS EXPO, I guide aspiring women entrepreneurs in identifying business opportunities, starting home-based businesses, developing personal brands, using digital platforms, marketing their products and services, and turning their interests into potential income sources.",
      "My vision is to encourage every woman to become confident, self-reliant and financially independent.",
    ],
    focusTitle: "Entrepreneurship Blueprint",
    points: [
      "Identifying hidden talents and viable business opportunities",
      "Starting and scaling home-based businesses",
      "Developing an authentic personal brand",
      "Using digital platforms to showcase and sell work",
      "Marketing products and services effectively",
      "Business Expo preparation and exhibition participation",
    ],
    approachSummary:
      "Hands-on business mentorship turning creative skills into real market offerings, backed by Business Expo exposure.",
    whoIsItFor: [
      "Aspiring women entrepreneurs wanting to monetize art, crafts, or coaching",
      "Homemakers seeking flexible, dignified home-based income",
      "Women artists and creators preparing for exhibitions & Business Expos",
    ],
    outcomes: [
      "Clear home-business launch roadmap and pricing confidence",
      "Strong personal brand presence across WhatsApp and Instagram",
      "Real-world exhibition and customer conversion readiness",
    ],
    formatDetails: {
      mode: "Live Online Workshops, Mentorship & Business Expos",
      format: "Group Training + 1:1 Business Launch Guidance",
      audience: "Aspiring Women Entrepreneurs & Skill Creators",
      reach: "India & Global Online Entrepreneurs",
    },
  },
  {
    slug: "workshops-seminars-community",
    num: "07",
    cat: "Community",
    icon: Globe,
    image: serviceCommunityImg,
    heroImage: communityBgImg,
    title: "Workshops, Seminars & Community Programs",
    tagline: "Customized Empowerment Programs for Institutions & Communities.",
    shortDesc:
      "Tailored collaborative sessions for schools, colleges, women associations, self-help groups, and entrepreneur communities.",
    overviewParagraphs: [
      "I conduct customized programs for schools, colleges, women associations, self-help groups, women entrepreneur communities, educational institutions and other organizations.",
      "These programs bring together motivation, meditation, mindfulness, personal development, art education, skill development, emotional wellbeing and entrepreneurship training.",
    ],
    focusTitle: "Who We Partner With & Program Scope",
    points: [
      "Schools, colleges and educational institutions",
      "Women associations and self-help groups (SHGs)",
      "Women entrepreneur communities and networks",
      "Combined motivation, meditation and mindfulness modules",
      "Art education, skill development and emotional wellbeing",
      "Entrepreneurship awareness and community empowerment training",
    ],
    approachSummary:
      "Fully customized workshop formats designed around your organization's audience size, goals, and schedule.",
    whoIsItFor: [
      "Women associations, clubs, and self-help groups",
      "Educational institutions and community welfare organizations",
      "Corporate CSR initiatives & women empowerment collectives",
    ],
    outcomes: [
      "High-impact group transformation and uplifting community energy",
      "Actionable skills in emotional resilience and financial empowerment",
      "Tailored curriculum aligned with organizational objectives",
    ],
    formatDetails: {
      mode: "In-Person Workshops & Live Virtual Community Events",
      format: "Half-Day, Full-Day, or Multi-Week Customized Series",
      audience: "Associations, SHGs, Schools & Organizations",
      reach: "Hyderabad, Pan-India & Global Virtual Events",
    },
  },
];

export function getServiceBySlug(slug: string): CoreService | undefined {
  return CORE_SERVICES.find((s) => s.slug === slug);
}
