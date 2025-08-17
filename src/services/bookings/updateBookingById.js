import { PrismaClient } from "@prisma/client";

const updateBookingById = async (id, updatedUser) => {
  const prisma = new PrismaClient();
  const booking = await prisma.booking.updateMany({
    where: { id },
    data: updatedUser,
  });

  return booking.count > 0 ? id : null; // With 'updateMany' gives Prisma a counter back or a null
};

export default updateBookingById;
