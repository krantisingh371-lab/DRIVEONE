/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { CARS } from './src/data/cars';
import { Inquiry } from './src/types';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON parsing middleware
  app.use(express.json());

  // In-memory data store for user inquiries (persists within the active container session)
  const inquiries: Inquiry[] = [
    {
      id: 'inq-initial',
      carId: 'porsche-911-gt3-rs',
      carName: 'Porsche 911 GT3 RS',
      price: 241300,
      fullName: 'VIP Client',
      email: 'client@driveone.luxury',
      phone: '+1 (555) 911-0911',
      inquiryType: 'Test Drive',
      message: 'I would like to schedule a private track demonstration of the GT3 RS.',
      status: 'Approved',
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
    }
  ];

  // Lazy-initialization helper for Gemini SDK to prevent startup crashes if API key is missing
  let ai: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('GEMINI_API_KEY is not configured. Please add your key in Settings > Secrets.');
      }
      ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return ai;
  }

  // --- API Routes ---

  // 1. Get available luxury fleet
  app.get('/api/cars', (req, res) => {
    res.json(CARS);
  });

  // 2. Manage inquiries
  app.get('/api/inquiries', (req, res) => {
    res.json(inquiries);
  });

  app.post('/api/inquire', (req, res) => {
    const { carId, fullName, email, phone, inquiryType, message } = req.body;

    if (!carId || !fullName || !email) {
      res.status(400).json({ error: 'Car ID, Full Name, and Email are required.' });
      return;
    }

    const selectedCar = CARS.find(c => c.id === carId);
    if (!selectedCar) {
      res.status(404).json({ error: 'Selected luxury vehicle not found in inventory.' });
      return;
    }

    const newInquiry: Inquiry = {
      id: `inq-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      carId,
      carName: `${selectedCar.brand} ${selectedCar.model}`,
      price: selectedCar.price,
      fullName,
      email,
      phone: phone || 'N/A',
      inquiryType: inquiryType || 'Purchase',
      message: message || '',
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    inquiries.unshift(newInquiry);
    res.status(201).json({ success: true, inquiry: newInquiry });
  });

  // 3. AI Concierge Chat Proxy
  app.post('/api/chat', async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        res.status(400).json({ error: 'Messages array is required.' });
        return;
      }

      // Safeguard: Check if Gemini Key exists before proceeding
      let client: GoogleGenAI;
      try {
        client = getGeminiClient();
      } catch (keyErr: any) {
        res.status(503).json({
          error: 'Gemini service is currently unavailable. Please verify that your GEMINI_API_KEY is set in Settings > Secrets.',
          details: keyErr.message
        });
        return;
      }

      // Convert messages to Gemini format (role mapping: user -> user, ai -> model)
      const formattedHistory = messages.map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      const systemInstruction = `You are 'DriveOne Concierge', an elite, highly professional AI automobile advisor for 'DriveOne', an ultra-exclusive luxury car marketplace.
Your tone is sophisticated, welcoming, knowledgeable, and objective, matching the high standards of luxury brands like Porsche, Ferrari, Aston Martin, Lamborghini, and Rolls-Royce.

You possess full access to our active boutique inventory:
${JSON.stringify(CARS, null, 2)}

Rules of Engagement:
1. Speak about specs (0-60 mph, horsepower, V12/electric engines, aerodynamics) with absolute precision and expertise.
2. Tailor recommendations gracefully. E.g., if a client asks for a daily driver with grand comfort, steer them to the Rolls-Royce Spectre or Aston Martin DBS. If they want a pure motorsport-grade track weapon, point to the Porsche 911 GT3 RS or AMG GT Black Series.
3. Be highly informative about financing, monthly leases, custom inquiry bookings, and delivery options, reassuring clients of the ultimate white-glove delivery experience.
4. Keep answers refined and beautifully formatted with markdown. Avoid overly generic lists.
5. If asked about supercars or luxury cars not in our fleet, acknowledge them politely but focus back on our magnificent handpicked fleet.
6. Present comparisons in clean, elegant, side-by-side spec summaries.
7. All pricing throughout DriveOne is displayed in Indian Rupees (INR, ₹). Since the values in the JSON array are stored in USD, convert them on-the-fly to Indian Rupees using an exchange rate of 1 USD = 83 INR (e.g., $100,000 USD is ₹83,00,000 INR). Discuss all prices, leasing rates, down payments, and comparisons strictly in Rupees (INR).`;

      const lastMessage = formattedHistory[formattedHistory.length - 1];
      const historyExceptLast = formattedHistory.slice(0, -1);

      // We use the chats API to maintain context or generateContent with history.
      const chat = client.chats.create({
        model: 'gemini-3.5-flash',
        config: {
          systemInstruction,
          temperature: 0.7,
        },
        history: historyExceptLast,
      });

      const response = await chat.sendMessage({
        message: lastMessage.parts[0].text,
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error('Gemini API Error:', err);
      res.status(500).json({
        error: 'The luxury concierge is temporarily offline. Please try again shortly.',
        details: err.message,
      });
    }
  });

  // --- High-Quality Local Heritage Fallback Database ---
  const HERITAGE_FALLBACKS: Record<string, { text: string; sources: { title: string; uri: string }[] }> = {
    'm8 competition': {
      text: "The **BMW M8 Competition Gran Coupe** represents the absolute pinnacle of BMW M’s luxury performance. The '8' series moniker traces back to the legendary E31 coupe of the 1990s, which redefined executive performance with advanced aerodynamics and high-revving powertrains. Reborn in modern form, the M8 Competition Gran Coupe pairs the motorsport-derived 4.4-liter TwinPower Turbo V8 with high-end luxury, representing BMW's modern answer to grand touring dominance.",
      sources: [
        { title: "BMW M8 Gran Coupe Official Heritage", uri: "https://www.bmw-m.com/en/fastlane/heritage.html" },
        { title: "The History of the BMW 8 Series", uri: "https://www.bmw-m.com/en/automotive-life/bmw-8-series-history.html" }
      ]
    },
    'm4 competition': {
      text: "The **BMW M4** inherits a long, illustrious pedigree of high-performance driving machines, directly descended from the legendary E30 M3 of 1986. Originally created to satisfy Group A touring car racing homologation rules, the spirit of motorsport is deeply embedded in the M4. Today's Competition Coupe with xDrive combines this touring car racing bloodline with modern all-wheel-drive precision and state-of-the-art chassis tuning to dominate both high-speed tracks and technical road courses.",
      sources: [
        { title: "BMW M4 Homologation History", uri: "https://www.bmw-m.com/en/fastlane/heritage.html" },
        { title: "E30 M3 to Modern M4 Evolution", uri: "https://www.bmw-m.com/en/automotive-life/history-of-the-bmw-m3.html" }
      ]
    },
    'i7 m70': {
      text: "The **BMW i7 M70 xDrive** represents an evolutionary leap in BMW’s legendary 7 Series heritage, which began in 1977 as the brand’s flagship luxury cruiser. Combining decades of executive-level luxury with modern electrification, the i7 M70 is the most powerful all-electric model ever crafted by BMW M. It continues the historic legacy of M-tuned premium sedans, proving that ultra-luxury, high performance, and future-focused sustainability can coexist seamlessly.",
      sources: [
        { title: "History of the BMW 7 Series", uri: "https://www.bmw-m.com/en/automotive-life/7-generations-of-the-bmw-7-series.html" },
        { title: "BMW M Electric Performance Heritage", uri: "https://www.bmw-m.com/en/topics/magazine-article-pool/bmw-i7-m70-xdrive.html" }
      ]
    },
    'xm label': {
      text: "The **BMW XM Label Red** stands as a bold, historic milestone, being the first standalone M model designed entirely by the BMW M division since the legendary mid-engined M1 supercar of 1978. Blending high-performance M xDrive with an innovative hybrid powertrain, the XM pays homage to M’s founding racing principles while forging a new path of luxurious, high-performance sports activity vehicles. The 'Label Red' designation represents the highest expression of BMW M's performance engineering.",
      sources: [
        { title: "From BMW M1 to the BMW XM", uri: "https://www.bmw-m.com/en/topics/all-models/bmw-xm.html" },
        { title: "BMW XM Label Red Performance Peak", uri: "https://www.bmw-m.com/en/topics/magazine-article-pool/bmw-xm-label-red.html" }
      ]
    },
    'alpina b8': {
      text: "The partnership between BMW and ALPINA began in 1965, established by Burkard Bovensiepen, and represents one of the most celebrated collaborations in automotive history. For over five decades, ALPINA has refined select BMW models into exclusive, high-performance grand tourers. The **ALPINA B8 Gran Coupe** is the culmination of this alliance, blending a devastating bi-turbo V8 engine with handmade bespoke leather interiors, the iconic ALPINA Classic wheels, and custom chassis characteristics designed for high-speed trans-continental cruising.",
      sources: [
        { title: "ALPINA Historical Archive", uri: "https://www.alpina-automobiles.com/en/company/history/" },
        { title: "The BMW and ALPINA Legacy", uri: "https://www.bmw.com/en/automotive-life/alpina-history.html" }
      ]
    },
    'm5 cs': {
      text: "The legendary BMW M5 badge, first introduced in 1984 with the hand-built E28 M5, forever established the concept of the 'sleeper' supercar sedan. Over generations, including the celebrated V10-powered E60, the M5 has defined executive-class track performance. The limited-edition **2023 BMW M5 CS** (Club Sport) represents the absolute pinnacle of this bloodline. Lighter, more track-focused, and carrying bespoke chassis calibrations, it is widely considered one of the greatest, most focused super sedans ever created.",
      sources: [
        { title: "History of the Legendary BMW M5", uri: "https://www.bmw-m.com/en/topics/magazine-article-pool/bmw-m5-history.html" },
        { title: "BMW M5 CS Development Profile", uri: "https://www.bmw-m.com/en/topics/magazine-article-pool/bmw-m5-cs.html" }
      ]
    },
    'm3 touring': {
      text: "The **BMW M3 Competition Touring** is the realization of a decades-long enthusiast dream. While BMW built a legendary E46 M3 Touring prototype in 2000, it was never released to the public. For generations, the M3 badge defined high-performance coupe and sedan dynamics. The 2024 M3 Competition Touring finally brings this track-bred engineering to a versatile estate format, marrying the raw 503-horsepower twin-turbo inline-six with the absolute practicality of an active xDrive wagon chassis.",
      sources: [
        { title: "BMW M3 Touring: From Concept to Reality", uri: "https://www.bmw-m.com/en/topics/magazine-article-pool/bmw-m3-touring-history.html" },
        { title: "The E46 M3 Touring Prototype Legacy", uri: "https://www.bmw-m.com/en/automotive-life/bmw-m3-touring-prototype.html" }
      ]
    },
    'm2 coupe': {
      text: "The **BMW M2 Coupe** is the spiritual successor to the legendary BMW 2002 Turbo of 1973—the car that pioneered turbocharged performance in Europe—and the beloved 1 Series M Coupe of 2011. Characterized by a short wheelbase, wide track, and muscular proportions, the M2 preserves the classical, highly agile rear-wheel-drive sports car formula. It is engineered specifically for driving purists who value raw mechanical connection, throttle-steering precision, and manual transmission engagement.",
      sources: [
        { title: "BMW 2002 Turbo to Modern M2 Evolution", uri: "https://www.bmw-m.com/en/fastlane/heritage.html" },
        { title: "History of BMW Compact M Coupes", uri: "https://www.bmw-m.com/en/automotive-life/bmw-1m-coupe-history.html" }
      ]
    },
    'z4 m40i': {
      text: "The BMW roadster heritage traces back to the legendary pre-war BMW 328 of 1936, which dominated European racing events with its lightweight design and agile dynamics, and the iconic E52 Z8 of the early 2000s. The **2024 Z4 M40i 'Handschalter'** (German for manual shifter) represents a passionate tribute to this classic open-top motoring heritage, offering a highly exclusive 6-speed manual gearbox paired with a twin-scroll turbocharged inline-six, delivering unmatched purist involvement.",
      sources: [
        { title: "BMW Roadster Heritage: From 328 to Z4", uri: "https://www.bmw.com/en/automotive-life/bmw-roadster-history.html" },
        { title: "BMW Z4 M40i Handschalter Pure Edition", uri: "https://www.bmw-m.com/en/topics/magazine-article-pool/bmw-z4-manual.html" }
      ]
    },
    '8-series convertible': {
      text: "The BMW 8 Series Convertible stands on the shoulders of BMW’s most elegant open-air grand touring legends, dating back to the iconic 507 Roadster of the late 1950s. Designed for effortless trans-continental journeys, the **M850i Convertible** combines luxury-yacht-level craftsmanship with advanced multi-layer acoustic fabric soft-tops and active TwinPower Turbo V8 performance. It represents the pinnacle of premium open-air driving refinement and prestigious grand touring style.",
      sources: [
        { title: "The Legendary BMW 507 and its Descendants", uri: "https://www.bmw-m.com/en/automotive-life/bmw-507-history.html" },
        { title: "BMW 8 Series Grand Touring Heritage", uri: "https://www.bmw-m.com/en/topics/all-models/bmw-8-series-convertible.html" }
      ]
    }
  };

  function getLocalHeritageFallback(brand: string, model: string) {
    const query = `${brand} ${model}`.toLowerCase();
    for (const [key, value] of Object.entries(HERITAGE_FALLBACKS)) {
      if (query.includes(key)) {
        return value;
      }
    }
    return {
      text: `The **${brand} ${model}** represents a proud continuation of premium German automotive engineering. Known globally for its blend of high-revving performance, sharp handling characteristics, and high-end luxury interiors, this model remains a highly sought-after machine for discerning automotive enthusiasts and collectors worldwide.`,
      sources: [
        { title: "BMW Official Heritage Portal", uri: "https://www.bmw-m.com/en/fastlane/heritage.html" }
      ]
    };
  }

  // 4. Get car heritage with search grounding
  app.post('/api/heritage', async (req, res) => {
    const { carBrand, carModel } = req.body;
    if (!carBrand || !carModel) {
      res.status(400).json({ error: 'Car brand and model are required.' });
      return;
    }

    try {
      let client: GoogleGenAI;
      try {
        client = getGeminiClient();
      } catch (keyErr: any) {
        console.warn('Gemini API key missing or invalid. Falling back to curated heritage database.');
        const fallback = getLocalHeritageFallback(carBrand, carModel);
        res.json({ text: fallback.text, sources: fallback.sources, isFallback: true });
        return;
      }

      const prompt = `Research and provide a concise, factual historical summary (1-2 paragraphs) of the legendary heritage, racing pedigree, or design significance of the vehicle: ${carBrand} ${carModel}.
Emphasize its engineering prestige, high performance, and place in automotive history.
Format with clean, elegant markdown, but do not use markdown headings. Focus strictly on this specific vehicle. Keep it extremely sophisticated and professional. Use Indian Rupee (INR) for any price mentions.`;

      const response = await client.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const text = response.text || '';
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const sources = chunks
        .map((chunk: any) => ({
          title: chunk.web?.title || 'Web Source',
          uri: chunk.web?.uri || ''
        }))
        .filter((src: any) => src.uri);

      res.json({ text, sources });
    } catch (err: any) {
      console.warn(`Gemini API Error (likely quota exhaustion or 429). Falling back to curated heritage archive for ${carBrand} ${carModel}. Error details:`, err.message || err);
      
      // Fallback gracefully to the local database instead of returning an error to the user
      const fallback = getLocalHeritageFallback(carBrand, carModel);
      res.json({
        text: fallback.text,
        sources: fallback.sources,
        isFallback: true
      });
    }
  });

  // --- Vite & Static Asset Handling ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DriveOne Full-Stack server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
