// LEGACY: Mock data - kept for reference only
// The application now uses EbikeService to fetch data from the backend API
// This file is no longer actively used in production

import { Ebike } from './models/ebike.model';

export const MOCK_EBIKES: Ebike[] = [
  {
    id: 1,
    name: 'Urban Cruiser',
    description: 'Comfortable city e-bike with long range.',
    price: 1799,
    charge: 520,
    power: 250,
    url: 'images/urban-cruiser.webp'
  },
  {
    id: 2,
    name: 'Mountain Explorer',
    description: 'Robust e-bike for off-road adventures.',
    price: 2399,
    charge: 600,
    power: 350,
    url: 'images/mountain-explorer.jpg'
  },
  {
    id: 3,
    name: 'Speedster Pro',
    description: 'High-speed e-bike for daily commuting.',
    price: 2099,
    charge: 480,
    power: 300,
    url: 'images/speedster-pro.jpg'
  }
];
