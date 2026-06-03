import { PrismaClient, Budget } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Password123", 10);

  // --- Users ---
  const admin = await prisma.user.upsert({
    where: { email: "admin@tripbuddy.ai" },
    update: {},
    create: { name: "Admin User", email: "admin@tripbuddy.ai", password: passwordHash, role: "ADMIN" },
  });

  const demo = await prisma.user.upsert({
    where: { email: "demo@tripbuddy.ai" },
    update: {},
    create: { name: "Demo Traveler", email: "demo@tripbuddy.ai", password: passwordHash, role: "USER" },
  });

  // --- Destinations ---
  const paris = await prisma.destination.upsert({
    where: { name_country: { name: "Paris", country: "France" } },
    update: {},
    create: {
      name: "Paris",
      country: "France",
      description: "The City of Light — art, cuisine and iconic landmarks.",
      latitude: 48.8566,
      longitude: 2.3522,
      imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    },
  });

  const tokyo = await prisma.destination.upsert({
    where: { name_country: { name: "Tokyo", country: "Japan" } },
    update: {},
    create: {
      name: "Tokyo",
      country: "Japan",
      description: "A dazzling blend of tradition and cutting-edge modernity.",
      latitude: 35.6762,
      longitude: 139.6503,
      imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf",
    },
  });

  // --- Hotels ---
  const hotel = await prisma.hotel.create({
    data: {
      name: "Hôtel Lumière",
      address: "12 Rue de Rivoli, Paris",
      pricePerNight: 220,
      rating: 4.6,
      destinationId: paris.id,
    },
  });

  // --- Activities ---
  await prisma.activity.createMany({
    data: [
      { name: "Eiffel Tower visit", category: "attraction", cost: 30, durationMins: 120, destinationId: paris.id },
      { name: "Louvre Museum", category: "attraction", cost: 22, durationMins: 180, destinationId: paris.id },
      { name: "Senso-ji Temple", category: "attraction", cost: 0, durationMins: 90, destinationId: tokyo.id },
      { name: "Shibuya food tour", category: "restaurant", cost: 60, durationMins: 150, destinationId: tokyo.id },
    ],
  });

  // --- Trip ---
  await prisma.trip.create({
    data: {
      userId: demo.id,
      title: "London → Paris getaway",
      source: "London",
      destination: "Paris",
      startDate: new Date("2026-07-10"),
      endDate: new Date("2026-07-14"),
      travelers: 2,
      budget: Budget.MEDIUM,
      status: "PLANNED",
      estimatedCost: 960,
      itinerary: {
        summary: "A 5-day cultural escape to Paris.",
        days: [
          { day: 1, title: "Arrival & Seine stroll", activities: ["Check in", "Evening river walk"], estimatedCost: 120 },
          { day: 2, title: "Museums", activities: ["Louvre", "Musée d'Orsay"], estimatedCost: 150 },
        ],
        tips: ["Buy a museum pass", "Use the Metro"],
        estimatedTotalCost: 960,
      },
    },
  });

  // --- Review + Bookmark ---
  await prisma.review.create({
    data: { userId: demo.id, destinationId: paris.id, rating: 5, comment: "Absolutely magical!" },
  });
  await prisma.bookmark.upsert({
    where: { userId_destinationId: { userId: demo.id, destinationId: tokyo.id } },
    update: {},
    create: { userId: demo.id, destinationId: tokyo.id },
  });

  console.log("Seed complete.");
  console.log("Admin login -> admin@tripbuddy.ai / Password123");
  console.log("Demo login  -> demo@tripbuddy.ai  / Password123");
  console.log({ admin: admin.email, demo: demo.email, hotel: hotel.name });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
