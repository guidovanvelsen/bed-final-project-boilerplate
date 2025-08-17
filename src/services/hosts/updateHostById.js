import { PrismaClient } from "@prisma/client";

const updateHostById = async (id, updatedUser) => {
  const prisma = new PrismaClient();
  const host = await prisma.host.updateMany({
    where: { id },
    data: updatedUser,
  });

  return host.count > 0 ? id : null; // With 'updateMany' gives Prisma a counter back or a null
};

export default updateHostById;
