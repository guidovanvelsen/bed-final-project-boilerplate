import { PrismaClient } from "@prisma/client";

export async function getUsers(username, email) {
  const prisma = new PrismaClient();

const filters = {};

  if (username) {
    filters.username = {
      contains: username,
    };
  }

  if (email) {
    filters.email = {
      contains: email,
    };
  }

  return prisma.user.findMany({
    where: filters,
  });
}

export default getUsers;
