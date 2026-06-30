/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Car } from '../types';

export const CARS: Car[] = [
  {
    id: 'bmw-m8-competition-gran-coupe',
    brand: 'BMW',
    model: 'M8 Competition Gran Coupe',
    year: 2024,
    price: 138800,
    horsepower: 617,
    zeroToSixty: 3.0,
    topSpeed: 190,
    engine: '4.4-liter TwinPower Turbo V8',
    drivetrain: 'xDrive All-Wheel Drive (AWD)',
    transmission: '8-speed M Steptronic Automatic',
    category: 'M Performance Flagship',
    fuelType: 'Petrol',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'The absolute pinnacle of BMW M division luxury and speed. Combining supercar performance with a breathtaking four-door silhouette, premium leather, and active carbon components.',
    features: [
      'M Carbon Ceramic Brakes',
      'Active M Differential',
      'Adaptive M Suspension Professional',
      'M Head-up Display',
      'Bowers & Wilkins Diamond Surround Sound System'
    ],
    provenance: 'Single Owner',
    handlingRating: 95,
    brakingRating: 94,
    aeroRating: 91,
    rarityScore: 90
  },
  {
    id: 'bmw-m4-competition-coupe',
    brand: 'BMW',
    model: 'M4 Competition xDrive Coupe',
    year: 2024,
    price: 86300,
    horsepower: 523,
    zeroToSixty: 3.4,
    topSpeed: 180,
    engine: '3.0-liter TwinPower Turbo Inline 6',
    drivetrain: 'xDrive All-Wheel Drive (AWD)',
    transmission: '8-speed M Steptronic Automatic',
    category: 'M Performance Coupe',
    fuelType: 'Petrol',
    image: 'https://images.unsplash.com/photo-1618245341355-d2a2c1490216?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1618245341355-d2a2c1490216?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An aggressively styled performance coupe featuring an advanced xDrive all-wheel-drive system, raw high-revving power, and razor-sharp motorsport track dynamics.',
    features: [
      'M Carbon Bucket Seats',
      'M Drift Analyser & Laptimer',
      'BMW Laserlights',
      'Carbon Fiber Exterior Pack',
      'Variable Sport Steering'
    ],
    provenance: 'Track Provenance',
    handlingRating: 97,
    brakingRating: 96,
    aeroRating: 92,
    rarityScore: 86
  },
  {
    id: 'bmw-i7-m70-xdrive',
    brand: 'BMW',
    model: 'i7 M70 xDrive',
    year: 2024,
    price: 168500,
    horsepower: 650,
    zeroToSixty: 3.5,
    topSpeed: 155,
    engine: 'Dual High-Performance Electric Motors',
    drivetrain: 'All-Wheel Drive (AWD)',
    transmission: 'Single-Speed Direct Drive',
    category: 'Ultra-Luxury EV Sedan',
    fuelType: 'Electric',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'The premier all-electric luxury experience. Blends a devastating 650 hp dual-motor electric drivetrain with unparalleled interior technology, including a massive rear theater screen.',
    features: [
      '31.3-inch Rear Theater Screen with Amazon Fire TV',
      'Panoramic Sky Lounge LED Roof',
      'Executive Lounge Seating Package',
      'BMW Crystal Headlights',
      'Automatic Opening and Closing Doors'
    ],
    provenance: 'Chassis #001',
    handlingRating: 84,
    brakingRating: 89,
    aeroRating: 88,
    rarityScore: 94
  },
  {
    id: 'bmw-xm-label-red',
    brand: 'BMW',
    model: 'XM Label Red',
    year: 2024,
    price: 185000,
    horsepower: 738,
    zeroToSixty: 3.7,
    topSpeed: 175,
    engine: '4.4-liter Twin-Turbo V8 Hybrid',
    drivetrain: 'M xDrive All-Wheel Drive (AWD)',
    transmission: '8-speed M Steptronic Automatic',
    category: 'High-Performance M SUV',
    fuelType: 'Hybrid',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'The most powerful M vehicle ever produced. The XM Label Red merges an electrified high-revving V8 with avant-garde exterior design and an opulent center console Lounge experience.',
    features: [
      'Exclusive Toronto Red Exterior Accents',
      'Vintage Coffee Merino Leather upholstery',
      'Alcantara Headliner with 3D prism structure',
      'Integral Active Steering',
      'Active Roll Stabilization'
    ],
    provenance: 'Private Collection',
    handlingRating: 89,
    brakingRating: 92,
    aeroRating: 83,
    rarityScore: 96
  },
  {
    id: 'bmw-alpina-b8-gran-coupe',
    brand: 'BMW',
    model: 'Alpina B8 Gran Coupe',
    year: 2024,
    price: 149300,
    horsepower: 612,
    zeroToSixty: 3.3,
    topSpeed: 201,
    engine: '4.4-liter Alpina Bi-Turbo V8',
    drivetrain: 'xDrive All-Wheel Drive (AWD)',
    transmission: '8-speed Sport Automatic',
    category: 'Ultra-Luxury Grand Tourer',
    fuelType: 'Petrol',
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Crafted in cooperation with the legendary house of Alpina. Provides an incredibly exclusive blend of 201 mph top speed capability and an ultra-plush, custom-tailored bespoke interior.',
    features: [
      'Alpina Classic 20-spoke Signature Wheels',
      'LAVALINA Hand-Stitched Leather Steering Wheel',
      'Alpina Blue Metallic Exclusive Paintwork',
      'Bespoke Alpina Exhaust System',
      'Alpina Digital Instrument Display Calibration'
    ],
    provenance: 'Concours Winner',
    handlingRating: 92,
    brakingRating: 93,
    aeroRating: 89,
    rarityScore: 98
  },
  {
    id: 'bmw-m5-cs',
    brand: 'BMW',
    model: 'M5 CS',
    year: 2023,
    price: 142000,
    horsepower: 627,
    zeroToSixty: 2.9,
    topSpeed: 190,
    engine: '4.4-liter Twin-Turbo V8',
    drivetrain: 'M xDrive All-Wheel Drive (AWD)',
    transmission: '8-speed M Steptronic Automatic',
    category: 'Race-Bred Super Sedan',
    fuelType: 'Petrol',
    image: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'The absolute ultimate incarnation of the modern performance sedan. The M5 CS is lighter, more powerful, and specifically tuned for unprecedented precision on-track and on-road.',
    features: [
      'Gold Bronze Kidney Grille and Accents',
      'Carbon Fiber Bonnet with Air Vents',
      'Four Individual Bucket Seats in Merino Leather',
      'Yellow Laser Icon Headlights',
      'Carbon Ceramic Brakes with Red Calipers'
    ],
    provenance: 'Private Collection',
    handlingRating: 98,
    brakingRating: 97,
    aeroRating: 93,
    rarityScore: 97
  },
  {
    id: 'bmw-m3-touring',
    brand: 'BMW',
    model: 'M3 Competition Touring',
    year: 2024,
    price: 98000,
    horsepower: 503,
    zeroToSixty: 3.6,
    topSpeed: 174,
    engine: '3.0-liter TwinPower Turbo Inline 6',
    drivetrain: 'M xDrive All-Wheel Drive (AWD)',
    transmission: '8-speed M Steptronic Automatic',
    category: 'High-Performance Estate',
    fuelType: 'Petrol',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'The ultimate dream of speed and versatility. Combining M3 sports car dynamics with the practicality of a Touring chassis, full-variable M xDrive, and track-level performance.',
    features: [
      'Extended Luggage Compartment Space',
      'Curved Display with M-specific Graphics',
      'M High-Gloss Shadowline Trim',
      'Adaptive M Suspension',
      'M Compound Brakes in Red'
    ],
    provenance: 'Single Owner',
    handlingRating: 94,
    brakingRating: 93,
    aeroRating: 87,
    rarityScore: 89
  },
  {
    id: 'bmw-m2-coupe',
    brand: 'BMW',
    model: 'M2 Coupe',
    year: 2024,
    price: 63200,
    horsepower: 453,
    zeroToSixty: 3.9,
    topSpeed: 177,
    engine: '3.0-liter TwinPower Turbo Inline 6',
    drivetrain: 'Rear-Wheel Drive (RWD)',
    transmission: '6-speed Manual',
    category: 'Pure Driver Coupe',
    fuelType: 'Petrol',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Compact, muscular, and unadulterated. The M2 delivers legendary rear-wheel drive agility, short wheelbase dynamics, and an active mechanical manual transmission for pure driver involvement.',
    features: [
      '6-Speed Manual Transmission with Gear Shift Assistant',
      'M Carbon Roof (Lighter Center of Gravity)',
      'Active M Differential',
      'M Traction Control (10 Stage Adjustable)',
      'Staggered 19"/20" M Light Alloy Wheels'
    ],
    provenance: 'Single Owner',
    handlingRating: 96,
    brakingRating: 91,
    aeroRating: 85,
    rarityScore: 82
  },
  {
    id: 'bmw-z4-m40i',
    brand: 'BMW',
    model: 'Z4 M40i Edition Handschalter',
    year: 2024,
    price: 70500,
    horsepower: 382,
    zeroToSixty: 4.2,
    topSpeed: 155,
    engine: '3.0-liter TwinPower Turbo Inline 6',
    drivetrain: 'Rear-Wheel Drive (RWD)',
    transmission: '6-speed Manual',
    category: 'High-End Roadster',
    fuelType: 'Petrol',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A dedicated purist roadster. The legendary "Handschalter" edition features a custom-engineered 6-speed manual gearbox, unique suspension tuning, and a classic open-top soft canopy.',
    features: [
      'Bespoke manual shifter linkage and console design',
      'Stiffened Front Anti-roll Bar',
      'San Remo Green Metallic Exclusive Paint',
      'Vernasca Cognac Leather Interior',
      'M Sport Differential and Brakes'
    ],
    provenance: 'Single Owner',
    handlingRating: 92,
    brakingRating: 90,
    aeroRating: 81,
    rarityScore: 85
  },
  {
    id: 'bmw-8-series-convertible',
    brand: 'BMW',
    model: 'M850i xDrive Convertible',
    year: 2024,
    price: 111000,
    horsepower: 523,
    zeroToSixty: 3.8,
    topSpeed: 155,
    engine: '4.4-liter TwinPower Turbo V8',
    drivetrain: 'xDrive All-Wheel Drive (AWD)',
    transmission: '8-speed Sport Automatic',
    category: 'Luxury Grand Tourer',
    fuelType: 'Petrol',
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Open-air high performance at the pinnacle of refinement. Enjoy the commanding roar of a TwinPower Turbo V8 matched with a lush, wind-deflected bespoke luxury interior.',
    features: [
      'Multi-layer insulated fabric soft-top',
      'Neck Warmer integrated into front headrests',
      'Glass Controls for shifter and iDrive dial',
      'Bowers & Wilkins Diamond Surround Sound',
      'Integral Active Steering'
    ],
    provenance: 'Single Owner',
    handlingRating: 88,
    brakingRating: 91,
    aeroRating: 84,
    rarityScore: 88
  }
];
