export type Category = 'Conference' | 'Workshop' | 'Meetup';

export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string; // ISO
  location: string;
  category: Category;
  createdByUser?: boolean;
  rsvps?: number;
}
