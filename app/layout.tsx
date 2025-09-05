import './globals.css';
import Header from '@/components/Header';
import { EventsProvider } from '@/lib/useEvents';

export const metadata = {
  title: 'Event Management System',
  description: 'View, create, and manage events with search and filters.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <EventsProvider>
          <Header />
          <main className="container">{children}</main>
        </EventsProvider>
      </body>
    </html>
  );
}
