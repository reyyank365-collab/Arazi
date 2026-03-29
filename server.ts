import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LISTINGS_FILE = path.join(__dirname, "listings.json");

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize listings file if it doesn't exist
  try {
    await fs.access(LISTINGS_FILE);
  } catch {
    const initialListings = [
      {
        id: 1,
        title: "The Obsidian Villa",
        price: "$12,500,000",
        location: "Clifton, Karachi",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000",
        category: "Villa",
        beds: 6,
        baths: 7,
        sqft: 8500,
        status: "On Sale"
      },
      {
        id: 2,
        title: "Azure Penthouse",
        price: "$8,200,000",
        location: "DHA Phase 8, Karachi",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000",
        category: "Penthouse",
        beds: 4,
        baths: 5,
        sqft: 4200,
        status: "On Sale"
      },
      {
        id: 3,
        title: "The Ivory Estate",
        price: "$15,000,000",
        location: "Emaar, Karachi",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000",
        category: "Estate",
        beds: 8,
        baths: 9,
        sqft: 12000,
        status: "Sold Out"
      }
    ];
    await fs.writeFile(LISTINGS_FILE, JSON.stringify(initialListings, null, 2));
  }

  // API routes
  app.get("/api/listings", async (req, res) => {
    try {
      const data = await fs.readFile(LISTINGS_FILE, "utf-8");
      res.json(JSON.parse(data));
    } catch (error) {
      res.status(500).json({ error: "Failed to read listings" });
    }
  });

  app.post("/api/listings", async (req, res) => {
    const { password, listing } = req.body;
    
    if (password !== "noormandokhail") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    try {
      const data = await fs.readFile(LISTINGS_FILE, "utf-8");
      const listings = JSON.parse(data);
      const newListing = { ...listing, id: Date.now() };
      listings.push(newListing);
      await fs.writeFile(LISTINGS_FILE, JSON.stringify(listings, null, 2));
      res.json(newListing);
    } catch (error) {
      res.status(500).json({ error: "Failed to save listing" });
    }
  });

  app.put("/api/listings/:id", async (req, res) => {
    const { password, listing } = req.body;
    const { id } = req.params;
    
    if (password !== "noormandokhail") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    try {
      const data = await fs.readFile(LISTINGS_FILE, "utf-8");
      let listings = JSON.parse(data);
      const index = listings.findIndex((l: any) => l.id === parseInt(id));
      
      if (index === -1) {
        return res.status(404).json({ error: "Listing not found" });
      }

      listings[index] = { ...listing, id: parseInt(id) };
      await fs.writeFile(LISTINGS_FILE, JSON.stringify(listings, null, 2));
      res.json(listings[index]);
    } catch (error) {
      res.status(500).json({ error: "Failed to update listing" });
    }
  });

  app.delete("/api/listings/:id", async (req, res) => {
    const { password } = req.body;
    const { id } = req.params;
    
    if (password !== "noormandokhail") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    try {
      const data = await fs.readFile(LISTINGS_FILE, "utf-8");
      let listings = JSON.parse(data);
      const filteredListings = listings.filter((l: any) => l.id !== parseInt(id));
      
      if (listings.length === filteredListings.length) {
        return res.status(404).json({ error: "Listing not found" });
      }

      await fs.writeFile(LISTINGS_FILE, JSON.stringify(filteredListings, null, 2));
      res.json({ message: "Listing deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete listing" });
    }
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
