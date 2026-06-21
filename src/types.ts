export interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  avatar: string;
  rating: number;
  isAnonymous?: boolean;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  image: string;
  iconName: string;
}

export interface StatItem {
  id: number;
  label: string;
  targetValue: number;
  suffix: string;
  iconName: string;
}
