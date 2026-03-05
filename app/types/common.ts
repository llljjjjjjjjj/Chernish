export interface FAQItem {
  question: string;
  answer: string;
  icon?: React.ReactNode;
}

export interface MenuItem {
  id: string;
  label: string;
  href: string;
}

export interface GalleryItem {
  image: string;
  title: string;
  description: string;
}
