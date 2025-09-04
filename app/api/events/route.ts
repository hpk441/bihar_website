// app/api/events/route.ts

export async function GET() {
  const events = [
    {
      id: '1',
      title: 'Patna Tech Meetup',
      description: 'A gathering of tech enthusiasts and startups in Patna.',
      address: 'Gyan Bhawan, Patna',
      image: '/images/aa.webp',
      date: '2025-09-05',
      time: '10:00 AM',
    },
    {
      id: '2',
      title: 'Bihar Street Food Festival',
      description: 'Taste authentic Bihar street delicacies from across the state.',
      address: 'Gandhi Maidan, Patna',
      image: '/images/bb.webp',
      date: '2025-09-07',
      time: '12:00 PM',
    },
    {
      id: '3',
      title: 'Bodh Gaya Cultural Night',
      description: 'Experience traditional dance and music in the spiritual city of Bodh Gaya.',
      address: 'Kalachakra Ground, Bodh Gaya',
      image: '/images/cc.avif',
      date: '2025-09-10',
      time: '6:30 PM',
    },
    {
      id: '4',
      title: 'Startup Conclave Bihar',
      description: 'Pitch your startup ideas and network with investors and mentors.',
      address: 'BIT Patna Campus, Patna',
      image: '/images/dd.webp',
      date: '2025-09-12',
      time: '9:00 AM',
    },
    {
      id: '5',
      title: 'Yoga Retreat in Rajgir',
      description: 'A serene yoga and meditation session amidst nature.',
      address: 'Venu Vana Park, Rajgir',
      image: '/images/ee.webp',
      date: '2025-09-15',
      time: '6:00 AM',
    },
    {
      id: '6',
      title: 'Bihar Handicraft & Art Fair',
      description: 'Discover handmade crafts, Madhubani paintings, and folk art workshops.',
      address: 'Patna Haat, Patna',
      image: '/images/rr.jpg',
      date: '2025-09-18',
      time: '11:00 AM',
    },
  ];

  // Add Google Search links for each event
  const eventsWithLinks = events.map((event) => ({
    ...event,
    mapUrl: `https://www.google.com/search?q=${encodeURIComponent(`${event.title} ${event.address}`)}`,
  }));

  return Response.json({ events: eventsWithLinks });
}
