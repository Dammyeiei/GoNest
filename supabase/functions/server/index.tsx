import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-4ab23f24/health", (c) => {
  return c.json({ status: "ok" });
});

// ==========================================
// GONEST API ROUTES
// ==========================================

// 1. Create Trip
app.post("/make-server-4ab23f24/trips", async (c) => {
  try {
    const body = await c.req.json();
    const { driverId, from, to, date, time, price, seats, carModel, preferences } = body;

    if (!driverId || !from || !to || !date || !time || !price || !seats) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const tripId = `trip_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const trip = {
      id: tripId,
      driverId,
      from,
      to,
      date,
      time,
      price,
      seats,
      availableSeats: seats,
      carModel: carModel || "ไม่ระบุ",
      preferences: preferences || [],
      createdAt: new Date().toISOString(),
      status: "active",
    };

    await kv.set(`trip:${tripId}`, trip);

    // Add to driver's trips list
    const driverTrips = (await kv.get(`user:${driverId}:trips`)) || [];
    driverTrips.push(tripId);
    await kv.set(`user:${driverId}:trips`, driverTrips);

    // Check and notify alerts
    const matchingAlertsCount = await checkAndNotifyAlerts(trip);
    console.log(`Trip created successfully: ${tripId} (Notified ${matchingAlertsCount} alerts)`);

    return c.json({ success: true, trip });
  } catch (error) {
    console.error("Error creating trip:", error);
    return c.json({ error: `Failed to create trip: ${error.message}` }, 500);
  }
});

// 2. Get All Trips (with filters)
app.get("/make-server-4ab23f24/trips", async (c) => {
  try {
    const { date, from, to, minPrice, maxPrice } = c.req.query();

    // Get all trips
    const allTrips = await kv.getByPrefix("trip:");

    let filteredTrips = allTrips.filter((trip: any) => trip.status === "active");

    // Apply filters
    if (date) {
      filteredTrips = filteredTrips.filter((trip: any) => trip.date === date);
    }
    if (from) {
      filteredTrips = filteredTrips.filter((trip: any) => 
        trip.from.toLowerCase().includes(from.toLowerCase())
      );
    }
    if (to) {
      filteredTrips = filteredTrips.filter((trip: any) => 
        trip.to.toLowerCase().includes(to.toLowerCase())
      );
    }
    if (minPrice) {
      filteredTrips = filteredTrips.filter((trip: any) => trip.price >= parseFloat(minPrice));
    }
    if (maxPrice) {
      filteredTrips = filteredTrips.filter((trip: any) => trip.price <= parseFloat(maxPrice));
    }

    return c.json({ success: true, trips: filteredTrips });
  } catch (error) {
    console.error("Error fetching trips:", error);
    return c.json({ error: `Failed to fetch trips: ${error.message}` }, 500);
  }
});

// 3. Get Trip by ID
app.get("/make-server-4ab23f24/trips/:id", async (c) => {
  try {
    const tripId = c.req.param("id");
    const trip = await kv.get(`trip:${tripId}`);

    if (!trip) {
      return c.json({ error: "Trip not found" }, 404);
    }

    return c.json({ success: true, trip });
  } catch (error) {
    console.error("Error fetching trip:", error);
    return c.json({ error: `Failed to fetch trip: ${error.message}` }, 500);
  }
});

// 4. Smart Search with AI Matching
app.post("/make-server-4ab23f24/search", async (c) => {
  try {
    const body = await c.req.json();
    const { userId, from, to, date, preferences, sortBy } = body;

    // Save search history for AI learning
    if (userId) {
      const searchHistory = (await kv.get(`user:${userId}:searches`)) || [];
      searchHistory.push({
        from,
        to,
        date,
        preferences,
        timestamp: new Date().toISOString(),
      });
      
      // Keep only last 100 searches
      if (searchHistory.length > 100) {
        searchHistory.shift();
      }
      
      await kv.set(`user:${userId}:searches`, searchHistory);
    }

    // Get all active trips
    const allTrips = await kv.getByPrefix("trip:");
    let trips = allTrips.filter((trip: any) => trip.status === "active" && trip.availableSeats > 0);

    // Calculate AI match score for each trip
    const tripsWithScores = trips.map((trip: any) => {
      const score = calculateMatchScore(trip, { from, to, date, preferences }, userId);
      return { ...trip, matchPercentage: score };
    });

    // Sort based on sortBy parameter
    let sortedTrips = tripsWithScores;
    switch (sortBy) {
      case "lowest_price":
        sortedTrips.sort((a: any, b: any) => a.price - b.price);
        break;
      case "earliest_departure":
        sortedTrips.sort((a: any, b: any) => a.time.localeCompare(b.time));
        break;
      case "closest_departure":
        sortedTrips.sort((a: any, b: any) => {
          const now = new Date();
          const timeA = new Date(`${a.date} ${a.time}`);
          const timeB = new Date(`${b.date} ${b.time}`);
          return Math.abs(timeA.getTime() - now.getTime()) - Math.abs(timeB.getTime() - now.getTime());
        });
        break;
      case "closest_arrival":
        // For demo, using departure time as proxy
        sortedTrips.sort((a: any, b: any) => a.time.localeCompare(b.time));
        break;
      default:
        // Sort by match percentage by default
        sortedTrips.sort((a: any, b: any) => b.matchPercentage - a.matchPercentage);
    }

    console.log(`Search completed: ${sortedTrips.length} trips found`);
    return c.json({ success: true, trips: sortedTrips });
  } catch (error) {
    console.error("Error searching trips:", error);
    return c.json({ error: `Failed to search trips: ${error.message}` }, 500);
  }
});

// AI Matching Algorithm
function calculateMatchScore(trip: any, searchParams: any, userId: string | null): number {
  let score = 0;

  // Route matching (40 points)
  if (searchParams.from && trip.from.toLowerCase().includes(searchParams.from.toLowerCase())) {
    score += 20;
  }
  if (searchParams.to && trip.to.toLowerCase().includes(searchParams.to.toLowerCase())) {
    score += 20;
  }

  // Exact route match bonus (10 points)
  if (searchParams.from && searchParams.to && 
      trip.from.toLowerCase() === searchParams.from.toLowerCase() &&
      trip.to.toLowerCase() === searchParams.to.toLowerCase()) {
    score += 10;
  }

  // Date matching (15 points)
  if (!searchParams.date || trip.date === searchParams.date) {
    score += 15;
  }

  // Preferences matching (20 points)
  if (searchParams.preferences && searchParams.preferences.length > 0) {
    const matchedPrefs = searchParams.preferences.filter((pref: string) => 
      trip.preferences && trip.preferences.includes(pref)
    );
    score += (matchedPrefs.length / searchParams.preferences.length) * 20;
  }

  // Price competitiveness (10 points)
  // Lower prices get higher scores
  if (trip.price <= 50) {
    score += 10;
  } else if (trip.price <= 100) {
    score += 7;
  } else if (trip.price <= 200) {
    score += 5;
  } else {
    score += 2;
  }

  // Available seats bonus (5 points)
  if (trip.availableSeats >= 3) {
    score += 5;
  } else if (trip.availableSeats >= 2) {
    score += 3;
  }

  return Math.min(Math.round(score), 100);
}

// 5. Create Booking
app.post("/make-server-4ab23f24/bookings", async (c) => {
  try {
    const body = await c.req.json();
    const { userId, tripId, seats } = body;

    if (!userId || !tripId || !seats) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    // Get trip
    const trip = await kv.get(`trip:${tripId}`);
    if (!trip) {
      return c.json({ error: "Trip not found" }, 404);
    }

    // Check availability
    if (trip.availableSeats < seats) {
      return c.json({ error: `Only ${trip.availableSeats} seats available` }, 400);
    }

    const bookingId = `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const booking = {
      id: bookingId,
      userId,
      tripId,
      seats,
      totalPrice: trip.price * seats,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    // Update trip available seats
    trip.availableSeats -= seats;
    await kv.set(`trip:${tripId}`, trip);

    // Save booking
    await kv.set(`booking:${bookingId}`, booking);

    // Add to user's bookings
    const userBookings = (await kv.get(`user:${userId}:bookings`)) || [];
    userBookings.push(bookingId);
    await kv.set(`user:${userId}:bookings`, userBookings);

    // Update user points (5 trips = 1 discount point)
    const userProfile = (await kv.get(`user:${userId}:profile`)) || {
      points: 0,
      totalTrips: 0,
      tier: "Bronze",
      isPremium: false,
    };
    userProfile.totalTrips += 1;
    userProfile.points += 1;

    // Update tier based on total trips
    if (userProfile.totalTrips >= 31) {
      userProfile.tier = "Gold";
    } else if (userProfile.totalTrips >= 11) {
      userProfile.tier = "Silver";
    } else {
      userProfile.tier = "Bronze";
    }

    await kv.set(`user:${userId}:profile`, userProfile);

    console.log(`Booking created successfully: ${bookingId}`);
    return c.json({ success: true, booking, userProfile });
  } catch (error) {
    console.error("Error creating booking:", error);
    return c.json({ error: `Failed to create booking: ${error.message}` }, 500);
  }
});

// 6. Get User Profile
app.get("/make-server-4ab23f24/user/:userId/profile", async (c) => {
  try {
    const userId = c.req.param("userId");
    
    const profile = (await kv.get(`user:${userId}:profile`)) || {
      points: 0,
      totalTrips: 0,
      tier: "Bronze",
      isPremium: false,
    };

    const bookings = (await kv.get(`user:${userId}:bookings`)) || [];
    const trips = (await kv.get(`user:${userId}:trips`)) || [];
    const searches = (await kv.get(`user:${userId}:searches`)) || [];

    return c.json({
      success: true,
      profile: {
        ...profile,
        totalBookings: bookings.length,
        totalCreatedTrips: trips.length,
        totalSearches: searches.length,
      },
    });
  } catch (error) {
    console.error("Error fetching user profile:", error);
    return c.json({ error: `Failed to fetch profile: ${error.message}` }, 500);
  }
});

// 7. Get User's Bookings
app.get("/make-server-4ab23f24/user/:userId/bookings", async (c) => {
  try {
    const userId = c.req.param("userId");
    const bookingIds = (await kv.get(`user:${userId}:bookings`)) || [];

    const bookings = await Promise.all(
      bookingIds.map(async (id: string) => {
        const booking = await kv.get(`booking:${id}`);
        if (booking) {
          const trip = await kv.get(`trip:${booking.tripId}`);
          return { ...booking, trip };
        }
        return null;
      })
    );

    return c.json({ success: true, bookings: bookings.filter(Boolean) });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return c.json({ error: `Failed to fetch bookings: ${error.message}` }, 500);
  }
});

// 8. Seed Sample Data
app.post("/make-server-4ab23f24/seed", async (c) => {
  try {
    // Sample trips data
    const sampleTrips = [
      {
        id: "trip_sample_1",
        driverId: "driver_sara",
        driverGender: "หญิง",
        from: "กรุงเทพฯ",
        to: "พัทยา",
        date: "2026-03-15",
        time: "08:00 น.",
        price: 250,
        seats: 4,
        availableSeats: 3,
        carModel: "Tesla Model 3",
        preferences: ["conversation", "music", "nosmoking"],
        createdAt: new Date().toISOString(),
        status: "active",
      },
      {
        id: "trip_sample_2",
        driverId: "driver_michael",
        driverGender: "ชาย",
        from: "กรุงเทพฯ",
        to: "ชลบุรี",
        date: "2026-03-15",
        time: "09:30 น.",
        price: 180,
        seats: 3,
        availableSeats: 2,
        carModel: "Honda Civic",
        preferences: ["music", "nosmoking"],
        createdAt: new Date().toISOString(),
        status: "active",
      },
      {
        id: "trip_sample_3",
        driverId: "driver_napat",
        driverGender: "LGBTQ+",
        from: "หอ F1",
        to: "ซอยคชพล",
        date: "2026-03-15",
        time: "08:05 น.",
        price: 20,
        seats: 4,
        availableSeats: 3,
        carModel: "Tesla Model 3",
        preferences: ["conversation", "nosmoking", "pets"],
        createdAt: new Date().toISOString(),
        status: "active",
      },
      {
        id: "trip_sample_4",
        driverId: "driver_attapol",
        driverGender: "ชาย",
        from: "หอใน",
        to: "ร้าน Wedrink",
        date: "2026-03-15",
        time: "08:15 น.",
        price: 22,
        seats: 3,
        availableSeats: 2,
        carModel: "Honda Accord",
        preferences: ["music", "nosmoking"],
        createdAt: new Date().toISOString(),
        status: "active",
      },
      {
        id: "trip_sample_5",
        driverId: "driver_nattida",
        driverGender: "หญิง",
        from: "หอพัก A",
        to: "ซอยคชพล",
        date: "2026-03-15",
        time: "07:50 น.",
        price: 18,
        seats: 1,
        availableSeats: 1,
        carModel: "Yamaha NMAX (มอเตอร์ไซค์)",
        preferences: ["conversation", "nosmoking"],
        createdAt: new Date().toISOString(),
        status: "active",
      },
    ];

    // Save all sample trips
    for (const trip of sampleTrips) {
      await kv.set(`trip:${trip.id}`, trip);
    }

    console.log("Sample data seeded successfully");
    return c.json({ success: true, message: "Sample data seeded", count: sampleTrips.length });
  } catch (error) {
    console.error("Error seeding data:", error);
    return c.json({ error: `Failed to seed data: ${error.message}` }, 500);
  }
});

// ==========================================
// NOTIFICATION ALERT API (PREMIUM FEATURE)
// ==========================================

// 9. Create Route Alert (Premium Only)
app.post("/make-server-4ab23f24/alerts", async (c) => {
  try {
    const body = await c.req.json();
    const { userId, from, to, date, preferences } = body;

    if (!userId || !from || !to) {
      return c.json({ error: "Missing required fields (userId, from, to)" }, 400);
    }

    // Check if user is Premium
    const userProfile = (await kv.get(`user:${userId}:profile`)) || {
      isPremium: false,
    };

    if (!userProfile.isPremium) {
      return c.json({ 
        error: "Premium membership required", 
        requiresPremium: true 
      }, 403);
    }

    const alertId = `alert_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const alert = {
      id: alertId,
      userId,
      from,
      to,
      date: date || null,
      preferences: preferences || [],
      active: true,
      createdAt: new Date().toISOString(),
      notificationCount: 0,
    };

    await kv.set(`alert:${alertId}`, alert);

    // Add to user's alerts list
    const userAlerts = (await kv.get(`user:${userId}:alerts`)) || [];
    userAlerts.push(alertId);
    await kv.set(`user:${userId}:alerts`, userAlerts);

    console.log(`Alert created successfully: ${alertId}`);
    return c.json({ success: true, alert });
  } catch (error) {
    console.error("Error creating alert:", error);
    return c.json({ error: `Failed to create alert: ${error.message}` }, 500);
  }
});

// 10. Get User's Alerts
app.get("/make-server-4ab23f24/user/:userId/alerts", async (c) => {
  try {
    const userId = c.req.param("userId");
    const alertIds = (await kv.get(`user:${userId}:alerts`)) || [];

    const alerts = await Promise.all(
      alertIds.map(async (id: string) => {
        return await kv.get(`alert:${id}`);
      })
    );

    return c.json({ 
      success: true, 
      alerts: alerts.filter(Boolean).filter((a: any) => a.active) 
    });
  } catch (error) {
    console.error("Error fetching alerts:", error);
    return c.json({ error: `Failed to fetch alerts: ${error.message}` }, 500);
  }
});

// 11. Delete Alert
app.delete("/make-server-4ab23f24/alerts/:alertId", async (c) => {
  try {
    const alertId = c.req.param("alertId");
    const alert = await kv.get(`alert:${alertId}`);

    if (!alert) {
      return c.json({ error: "Alert not found" }, 404);
    }

    // Mark as inactive instead of deleting
    alert.active = false;
    await kv.set(`alert:${alertId}`, alert);

    console.log(`Alert deactivated: ${alertId}`);
    return c.json({ success: true, message: "Alert removed" });
  } catch (error) {
    console.error("Error deleting alert:", error);
    return c.json({ error: `Failed to delete alert: ${error.message}` }, 500);
  }
});

// 12. Check Alerts when Trip is Created (called internally)
async function checkAndNotifyAlerts(trip: any) {
  try {
    const allAlerts = await kv.getByPrefix("alert:");
    
    const matchingAlerts = allAlerts.filter((alert: any) => {
      if (!alert.active) return false;
      
      // Check route match
      const fromMatch = trip.from.toLowerCase().includes(alert.from.toLowerCase());
      const toMatch = trip.to.toLowerCase().includes(alert.to.toLowerCase());
      
      // Check date match (if specified)
      const dateMatch = !alert.date || trip.date === alert.date;
      
      return fromMatch && toMatch && dateMatch;
    });

    // Create notifications for matching alerts
    for (const alert of matchingAlerts) {
      const notificationId = `notification_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const notification = {
        id: notificationId,
        userId: alert.userId,
        alertId: alert.id,
        tripId: trip.id,
        type: "new_trip_match",
        message: `มีทริปใหม่ตรงกับการแจ้งเตือนของคุณ: ${trip.from} → ${trip.to}`,
        read: false,
        createdAt: new Date().toISOString(),
      };

      await kv.set(`notification:${notificationId}`, notification);

      // Add to user's notifications
      const userNotifications = (await kv.get(`user:${alert.userId}:notifications`)) || [];
      userNotifications.unshift(notificationId); // Add to beginning
      await kv.set(`user:${alert.userId}:notifications`, userNotifications);

      // Update alert notification count
      alert.notificationCount += 1;
      alert.lastNotified = new Date().toISOString();
      await kv.set(`alert:${alert.id}`, alert);

      console.log(`Notification sent to user ${alert.userId} for trip ${trip.id}`);
    }

    return matchingAlerts.length;
  } catch (error) {
    console.error("Error checking alerts:", error);
    return 0;
  }
}

// 13. Get User's Notifications
app.get("/make-server-4ab23f24/user/:userId/notifications", async (c) => {
  try {
    const userId = c.req.param("userId");
    const notificationIds = (await kv.get(`user:${userId}:notifications`)) || [];

    const notifications = await Promise.all(
      notificationIds.slice(0, 50).map(async (id: string) => { // Limit to 50 latest
        const notification = await kv.get(`notification:${id}`);
        if (notification && notification.tripId) {
          const trip = await kv.get(`trip:${notification.tripId}`);
          return { ...notification, trip };
        }
        return notification;
      })
    );

    return c.json({ 
      success: true, 
      notifications: notifications.filter(Boolean) 
    });
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return c.json({ error: `Failed to fetch notifications: ${error.message}` }, 500);
  }
});

Deno.serve(app.fetch);