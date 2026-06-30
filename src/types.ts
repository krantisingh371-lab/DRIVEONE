/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  horsepower: number;
  zeroToSixty: number; // in seconds
  topSpeed: number; // in mph
  engine: string;
  drivetrain: string;
  category: string;
  transmission: string;
  fuelType: 'Petrol' | 'Hybrid' | 'Electric';
  image: string;
  gallery: string[];
  description: string;
  features: string[];
  provenance?: 'Single Owner' | 'Track Provenance' | 'Concours Winner' | 'Private Collection' | 'Chassis #001';
  handlingRating?: number;
  brakingRating?: number;
  aeroRating?: number;
  rarityScore?: number;
}

export interface Inquiry {
  id: string;
  carId: string;
  carName: string;
  price: number;
  fullName: string;
  email: string;
  phone: string;
  inquiryType: 'Purchase' | 'Finance' | 'Lease' | 'Test Drive';
  message: string;
  status: 'Pending' | 'Contacted' | 'Approved';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}
