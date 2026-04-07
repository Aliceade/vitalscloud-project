import { prisma } from "../prisma/client.js";

export const getAllVitals = async () => {
  return await prisma.vital.findMany({
    include: { patient: true },
  });
};

export const createVital = async (data) => {
  return await prisma.vital.create({
    data,
  });
};