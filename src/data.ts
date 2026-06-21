import { Testimonial, FAQItem, ServiceItem, StatItem } from "./types";

export const STATS_DATA: StatItem[] = [
  {
    id: 1,
    label: "Residents in Care",
    targetValue: 120,
    suffix: "+",
    iconName: "Home",
  },
  {
    id: 2,
    label: "Free Charity Residents",
    targetValue: 60,
    suffix: "",
    iconName: "Heart",
  },
  {
    id: 3,
    label: "Full-Time Medical Staff",
    targetValue: 15,
    suffix: "+",
    iconName: "Stethoscope",
  },
  {
    id: 4,
    label: "Years of Service",
    targetValue: 8,
    suffix: " Years",
    iconName: "Award",
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 1,
    name: "Sadia M.",
    location: "Toronto, Canada",
    text: "I live in Toronto and my mother is 84. Finding Nobal Care was the greatest relief of my life. The weekly video calls and the attentiveness of the staff made me feel like I hadn't left her at all.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
    rating: 5,
  },
  {
    id: 2,
    name: "Tariq F.",
    location: "Dubai, UAE",
    text: "We were skeptical of nursing homes due to cultural stigma. But the dignity they show our father — the prayers, the halal meals, the respect — it aligned perfectly with our values.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    rating: 5,
  },
  {
    id: 3,
    name: "Dr. Kamran H.",
    location: "Lahore, Pakistan",
    text: "My mother has Parkinson's. The physiotherapy team here is exceptional. Her mobility has genuinely improved in 4 months. Deeply grateful for local excellence.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    rating: 5,
  },
  {
    id: 4,
    name: "Anonymous Donor",
    location: "Overseas Pakistani",
    text: "I donated my Zakat here knowing it would go to a deserving elder. The transparency reports they share make me confident every rupee is spent honestly.",
    avatar: "",
    rating: 5,
    isAnonymous: true,
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 1,
    title: "24/7 Nursing Care",
    description: "Round-the-clock trained nurses on every floor. Vitals monitoring, medication administration, and precise wound care with loving supervision.",
    image: "https://images.unsplash.com/photo-1584467735867-4297ae2ebcee?w=600&q=80",
    iconName: "Activity",
  },
  {
    id: 2,
    title: "Doctor Consultations",
    description: "On-site physician visits twice daily. Specialist consultations arranged on-demand for cardiology, neurology, and orthopedic health concerns.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80",
    iconName: "Stethoscope",
  },
  {
    id: 3,
    title: "Customised Nutrition",
    description: "Dietitian-designed halal meals. Diabetic-friendly, low-sodium, soft-food formats, and rich Islamic-mandated healthy foods prepared daily by certified chefs.",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&q=80",
    iconName: "Utensils",
  },
  {
    id: 4,
    title: "Physical Rehabilitation",
    description: "State-of-the-art physiotherapy room with trained rehab therapists. Tailored fall-prevention routines, post-surgery physical recovery plans, and mobility assistance.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    iconName: "Accessibility",
  },
  {
    id: 5,
    title: "Memory & Dementia Care",
    description: "Secure, calm, specially designed wing for seniors moving through Alzheimer's and cognitive shifts. Gentle cognitive activation exercises and compassionate staff.",
    image: "https://images.unsplash.com/photo-1576765607924-3f7b8410a787?w=600&q=80",
    iconName: "Brain",
  },
  {
    id: 6,
    title: "Emergency Response",
    description: "Continuous backup emergency protocols. Oxygen supply pipelines, primary life savings equipment, dedicated 24-hour on-duty ambulance, and direct hospital liaison.",
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=600&q=80",
    iconName: "HeartPulse",
  },
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 1,
    question: "Is Nobal Care a government-registered facility?",
    answer: "Yes, Nobal Care is fully registered with the Punjab Charity Commission and the government healthcare authorities in Lahore. We are audited annually of our operations, Zakat funds, and general accounts to ensure full compliance of legal standards.",
  },
  {
    id: 2,
    question: "What is included in the premium monthly fee?",
    answer: "Our premium package is comprehensive and structured for Overseas and local families desiring top-tier care. It covers absolute round-the-clock nursing supervision, private air-conditioned en-suite rooms, daily doctor consultations, dietitian-approved customized meals, mental and recreational activities, daily laundry, physical therapy sessions, and scheduled weekly HD video calls with family liaison.",
  },
  {
    id: 3,
    question: "How does the Zakat / charity admission process work?",
    answer: "The Free Wing of Nobal Care is reserved for genuinely destitute elders who have no immediate family support. We have an independent board that assesses candidates through rigorous verification checks conforming to Shariah Zakat-eligibility. Once approved, they receive identical access to medical treatment, boarding, and meals, fully subsidized by surplus earnings from premium clients and direct donor donations.",
  },
  {
    id: 4,
    question: "Can family members visit at any time?",
    answer: "Yes. While we have structured visiting hours (10:00 AM to 7:00 PM) to ensure residents receive adequate rest and therapy, we are highly flexible with international travelers and family members visiting from overseas. In addition, video link connections are accessible 24/7 on special request.",
  },
  {
    id: 5,
    question: "What happens in a medical emergency?",
    answer: "Our facility has oxygen backup, defibrillator systems, and dedicated emergency medics stationed on site. If immediate hospitalization is necessary, our standby ambulance transfers the resident to our partnered secondary/tertiary hospital in Lahore immediately, while our liaison coordinator keeps families informed in real time.",
  },
  {
    id: 6,
    question: "Do you provide care for dementia or Alzheimer's patients?",
    answer: "Yes, our dedicated Memory Care Wing is constructed specifically with safety buffers for patients with cognitive decline. Our nurses are specially trained in handling dementia with gentle, dignity-supporting and validation techniques.",
  },
  {
    id: 7,
    question: "Can overseas families manage admission and payments remotely?",
    answer: "Yes, 100%. Over 60% of our premium residents have sponsors who are Overseas Pakistanis living in the US, UK, UAE, and Canada. We facilitate online onboarding, virtual medical evaluations, e-signatures for contracts, and secure online wire transfers or card payments for monthly fees.",
  },
  {
    id: 8,
    question: "How do you ensure the dignity and religious needs of residents?",
    answer: "This is the core of our enterprise. We have a beautiful indoor dedicated mosque/prayer room, organize voluntary group Durood recitations, facilitate Quran reading circles, and host regular spiritual lectures. Our staff is trained to treat every resident as an elder of their own family, avoiding sterile clinical protocols in favor of warmth and cultural intimacy.",
  },
];
