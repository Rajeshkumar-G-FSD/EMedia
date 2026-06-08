export interface Inquiry {
  id: string;
  firstName: string;
  lastName: string;
  eventType: string;
  anticipatedDate: string;
  details: string;
  timestamp: string;
  status: 'Pending' | 'Approved' | 'Closed';
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Weddings' | 'Balloons' | 'Corporate' | 'Milestone';
  imageUrl: string;
  description: string;
  capacity?: string;
  themeColor?: string;
  date?: string;
}

export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  bgUrl: string;
  iconName: 'Sparkles' | 'Heart' | 'Briefcase' | 'Star';
}
