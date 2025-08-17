import { PrismaClient } from "@prisma/client";

export async function getProperties(location, pricePerNight) {
  const prisma = new PrismaClient();

  const filters = {};

  if (location) {
    filters.location = {
      contains: location,
    };
  }

  const parsedPrice = pricePerNight ? parseFloat(pricePerNight) : null; // parse to a number or null

  if (parsedPrice !== null && !isNaN(parsedPrice)) {
    // Exacte match
    // filters.pricePerNight = { equals: parsedPrice };

    // Shows all the properties that deviate within ± 2.5% of the quoted price (pricePerNight).
    // Allow margin of error to handle rounding differences and typos.
    const delta = parsedPrice * 0.025;
    filters.pricePerNight = {
      gte: parsedPrice - delta,
      lte: parsedPrice + delta,
    };
  }

  return prisma.property.findMany({
    where: filters,

    include: {
      reviews: {
        select: {
          rating: true,
          comment: true,
        },
      },
      host: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });
}

export default getProperties;
