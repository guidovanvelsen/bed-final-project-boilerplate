import { PrismaClient } from "@prisma/client";

const getHostById = async (id) => {
  const prisma = new PrismaClient();
  const host = await prisma.host.findUnique({
    where: { id },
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
  return host;
};

export default getHostById;
