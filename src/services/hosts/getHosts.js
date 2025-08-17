import { PrismaClient } from "@prisma/client";

export async function getHosts(name) {
  const prisma = new PrismaClient();

  const filters = {};

  if (name) {
    filters.name = {
      contains: name,
    };
  }

  return prisma.host.findMany({
    where: filters,

    include: {
      properties: {
        select: {
          title: true,
          description: true,
          location: true,
          pricePerNight: true,
          bedroomCount: true,
          bathRoomCount: true,
          maxGuestCount: true,
          rating: true,
        },
      },
    },
  });
}

export default getHosts;
