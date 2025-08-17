import { PrismaClient } from "@prisma/client";

const updatePropertyById = async (id, updatedUser) => {
  const prisma = new PrismaClient();
  const property = await prisma.property.updateMany({
    where: { id },
    data: updatedUser,
  });

  return property.count > 0 ? id : null; // With 'updateMany' gives Prisma a counter back or a null
};

export default updatePropertyById;
