import { NextResponse } from 'next/server';
import { EventItem } from '@/lib/types';

const events: EventItem[] = [
  {
    id: '1',
    title: 'React Summit Dhaka',
    description: 'A full-day conference focused on modern React patterns',
    date: new Date(Date.now() + 1000*60*60*24*5).toISOString(),
    location: 'Dhaka, Bangladesh',
    category: 'Conference',
    rsvps: 12
  },
  {
    id: '2',
    title: 'TypeScript for Beginners',
    description: 'A practical workshop to level up',
    date: new Date(Date.now() + 1000*60*60*24*12).toISOString(),
    location: 'Online',
    category: 'Workshop',
    rsvps: 7
  },
  {
    id: '3',
    title: 'Sunday Meetup',
    description: 'Weekly casual meetup to share projects',
    date: new Date(Date.now() + 1000*60*60*24*20).toISOString(),
    location: 'Dhaka, Bangladesh',
    category: 'Meetup',
    rsvps: 4
  }
];

export async function GET() {
  return NextResponse.json(events);
}
