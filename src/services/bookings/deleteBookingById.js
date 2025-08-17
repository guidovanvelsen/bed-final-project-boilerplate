import { PrismaClient } from "@prisma/client";

const deleteBookingById = async (id) => {
  const prisma = new PrismaClient();
  const booking = await prisma.booking.deleteMany({
    where: { id },
  });
  return booking.count > 0 ? id : null; // With 'deleteMany' gives Prisma a counter back or a null
};

export default deleteBookingById;
