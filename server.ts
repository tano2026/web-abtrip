import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Search Flights
  // In a real production app, you would use the Amadeus SDK or fetch their API here.
  // Example: 
  // const amadeus = new Amadeus({ clientId: process.env.AMADEUS_CLIENT_ID, clientSecret: process.env.AMADEUS_CLIENT_SECRET });
  // const response = await amadeus.shopping.flightOffersSearch.get({ ... });
  
  app.get("/api/flights/search", async (req, res) => {
    const { origin, destination, date, returnDate, passengers } = req.query;
    
    console.log(`Searching flights from ${origin} to ${destination} on ${date}`);

    // Simulating a real API response with a small delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mocking "Real" Data that looks like it came from a GDS
    const mockRealFlights = [
      {
        airline: 'Vietnam Airlines',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Vietnam_Airlines_logo.svg/1200px-Vietnam_Airlines_logo.svg.png',
        flightNo: 'VN 11',
        depTime: '23:15',
        arrTime: '06:45 (+1)',
        duration: '13h 30m',
        stops: 'Bay thẳng',
        price: (Math.random() * 5000000 + 15000000).toLocaleString('vi-VN').split(',')[0],
        type: 'Phổ thông linh hoạt',
        remainingSeats: 5
      },
      {
        airline: 'Qatar Airways',
        logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/9/9b/Qatar_Airways_Logo.svg/1200px-Qatar_Airways_Logo.svg.png',
        flightNo: 'QR 971',
        depTime: '19:20',
        arrTime: '05:30 (+1)',
        duration: '16h 10m',
        stops: '1 điểm dừng (DOH)',
        price: (Math.random() * 3000000 + 12000000).toLocaleString('vi-VN').split(',')[0],
        type: 'Phổ thông tiêu chuẩn',
        remainingSeats: 2
      },
      {
        airline: 'Emirates',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Emirates_logo.svg/1200px-Emirates_logo.svg.png',
        flightNo: 'EK 393',
        depTime: '23:55',
        arrTime: '12:15 (+1)',
        duration: '18h 20m',
        stops: '1 điểm dừng (DXB)',
        price: (Math.random() * 4000000 + 14000000).toLocaleString('vi-VN').split(',')[0],
        type: 'Phổ thông linh hoạt',
        remainingSeats: 8
      }
    ];

    res.json({
      success: true,
      data: mockRealFlights,
      source: 'Amadeus GDS (Simulated)'
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
