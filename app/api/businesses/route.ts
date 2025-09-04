export async function GET() {
  const overpassUrl = 'https://overpass-api.de/api/interpreter';

  // Smaller area: Patna city
  const query = `
    [out:json];
    (
      node["shop"](25.58,85.05,25.65,85.20);
    );
    out body;
  `;

  try {
    const response = await fetch(overpassUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'PatnaShopsApp/1.0'
      },
      body: `data=${encodeURIComponent(query)}`
    });

    const raw = await response.text();
    console.log("RAW RESPONSE:", raw); // Debug log
    const data = JSON.parse(raw);

    if (!data.elements || data.elements.length === 0) {
      return new Response(JSON.stringify([]), { status: 200 });
    }

    const imageList = [
      "/business-images/a.avif",
      "/business-images/b.jpg",
      "/business-images/c.webp",
      "/business-images/d.avif",
      "/business-images/e.jpg",
      "/business-images/f.avif",
      "/business-images/g.jpg",
      "/business-images/h.jpg",
      "/business-images/j.jpg",
      "/business-images/l.avif"
    ];

    const startLat = 25.6127; // Patna center
    const startLon = 85.1589;

    const businesses = data.elements
      .filter(el => el.tags?.name)
      .slice(0, 10)
      .map((el, i) => {
        const lat = el.lat || el.center?.lat;
        const lon = el.lon || el.center?.lon;

        const address = el.tags['addr:street'] || el.tags['addr:city']
          ? `${el.tags['addr:street'] || ''} ${el.tags['addr:city'] || 'Patna'}`
          : `Lat: ${lat.toFixed(4)}, Lon: ${lon.toFixed(4)}`;

        return {
          id: el.id,
          name: el.tags.name,
          category: el.tags.shop || 'General',
          address: address,
          location: { lat, lon },
          image: imageList[i % imageList.length],
          directionsUrl: `https://maps.openrouteservice.org/directions?n1=${lat}&n2=${lon}&n3=14&a=${startLat},${startLon},${lat},${lon}&b=0&c=0&k1=en-US&k2=km`
        };
      });

    return new Response(JSON.stringify(businesses), {
      headers: { 'Content-Type': 'application/json' },
      status: 200
    });
  } catch (err) {
    console.error('Fetch error:', err);
    return new Response(JSON.stringify({ error: err.message || 'Unknown error' }), {
      status: 500
    });
  }
}
