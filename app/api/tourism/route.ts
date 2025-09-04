// app/api/tourism/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  const data = [
    {
      id: 1,
      name: "Mahabodhi Temple",
      description: "UNESCO World Heritage site in Bodh Gaya, where Lord Buddha attained enlightenment.",
      image: "/tourism/a.jpg",
      lat: 24.6951,
      lon: 84.9910,
      address: "Bodh Gaya, Gaya District",
      category: "Religious",
      mapUrl: "https://maps.google.com/?q=24.6951,84.9910"
    },
    {
      id: 2,
      name: "Nalanda University Ruins",
      description: "Ancient university ruins, a symbol of Bihar’s rich educational heritage.",
      image: "/tourism/b.jpg",
      lat: 25.1357,
      lon: 85.4436,
      address: "Nalanda, Bihar",
      category: "Historic",
      mapUrl: "https://maps.google.com/?q=25.1357,85.4436"
    },
    {
      id: 3,
      name: "Patna Sahib Gurudwara",
      description: "A sacred Sikh pilgrimage site built at the birthplace of Guru Gobind Singh Ji.",
      image: "/tourism/c.jpg",
      lat: 25.6206,
      lon: 85.1976,
      address: "Patna City, Patna",
      category: "Religious",
      mapUrl: "https://maps.google.com/?q=25.6206,85.1976"
    },
    {
      id: 4,
      name: "Vikramshila University Ruins",
      description: "Historical ruins of the ancient Buddhist learning center from the Pala dynasty era.",
      image: "/tourism/d.png",
      lat: 25.4011,
      lon: 87.0274,
      address: "Bhagalpur District, Bihar",
      category: "Historic",
      mapUrl: "https://maps.google.com/?q=25.4011,87.0274"
    },
    {
      id: 5,
      name: "Rajgir Hot Springs",
      description: "Natural hot springs believed to have healing properties, popular among tourists.",
      image: "/tourism/e.jpg",
      lat: 25.0265,
      lon: 85.4235,
      address: "Rajgir, Nalanda District",
      category: "Nature",
      mapUrl: "https://maps.google.com/?q=25.0265,85.4235"
    },
    {
      id: 6,
      name: "Golghar",
      description: "Historic granary built in 1786 offering panoramic views of Patna city.",
      image: "/tourism/f.jpg",
      lat: 25.6201,
      lon: 85.1376,
      address: "Patna, Bihar",
      category: "Monument",
      mapUrl: "https://maps.google.com/?q=25.6201,85.1376"
    },
    {
      id: 7,
      name: "Barabar Caves",
      description: "Ancient rock-cut caves dating back to the Maurya Empire.",
      image: "/tourism/g.webp",
      lat: 25.0337,
      lon: 85.0571,
      address: "Jehanabad District, Bihar",
      category: "Historic",
      mapUrl: "https://maps.google.com/?q=25.0337,85.0571"
    },
    {
      id: 8,
      name: "Kanwar Lake Bird Sanctuary",
      description: "Asia's largest freshwater oxbow lake and a haven for migratory birds.",
      image: "/tourism/h.jpg",
      lat: 25.6794,
      lon: 86.1452,
      address: "Begusarai District, Bihar",
      category: "Nature",
      mapUrl: "https://maps.google.com/?q=25.6794,86.1452"
    },
    {
      id: 9,
      name: "Madhubani Village",
      description: "Famous for its vibrant Madhubani paintings and traditional art forms.",
      image: "/tourism/i.jpg",
      lat: 26.3587,
      lon: 86.0711,
      address: "Madhubani District, Bihar",
      category: "Art",
      mapUrl: "https://maps.google.com/?q=26.3587,86.0711"
    },
    {
      id: 10,
      name: "Kaimur Hills",
      description: "Scenic hill range with waterfalls, forests, and ancient cave art.",
      image: "/tourism/j.jpeg",
      lat: 25.0624,
      lon: 83.6007,
      address: "Kaimur District, Bihar",
      category: "Nature",
      mapUrl: "https://maps.google.com/?q=25.0624,83.6007"
    }
  ];

  return NextResponse.json(data);
}
