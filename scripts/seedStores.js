import axios from 'axios';
import { Store } from '../models/storeModel.js';
import dotenv from 'dotenv';
dotenv.config();

// Example: Seed stores for "coffee shops in London"
const SEARCH_QUERY = 'coffee shop, London, UK';
const LIMIT = 10;

async function seedFromOpenStreetMap() {
  try {
    console.log(`🔍 Fetching "${SEARCH_QUERY}" from OpenStreetMap...`);
    
    const response = await axios.get(process.env.OPENSTREETMAP_API, {
      params: {
        q: SEARCH_QUERY,
        format: 'json',
        limit: LIMIT
      },
      headers: { 'User-Agent': 'Project3/1.0' }
    });

    const places = response.data;
    console.log(`📦 Found ${places.length} places`);

    for (const place of places) {
      const storeData = {
        name: place.display_name.split(',')[0],
        country: place.address?.country || 'Unknown',
        area: place.display_name,
        lat: parseFloat(place.lat),
        lng: parseFloat(place.lon),
        category: place.type || 'shop',
        rating: null,
        image_path: null,
        map_link: `https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lon}#map=16/${place.lat}/${place.lon}`,
        operating: true,
        description: 'Imported from OpenStreetMap',
        opening_hours: null,
        owner_id: null
      };

      const id = await Store.create(storeData);
      console.log(`✅ Added store: ${storeData.name} (ID: ${id})`);
    }

    console.log('🎉 Seeding complete!');
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedFromOpenStreetMap();
}

export { seedFromOpenStreetMap };