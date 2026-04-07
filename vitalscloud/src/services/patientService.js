import { prisma } from "../prisma/client.js";

export const getAllPatients = async () => {
  return await prisma.patient.findMany({
    include: { vitals: true },
  });
};

export const getPatientById = async (id) => {
  return await prisma.patient.findUnique({
    where: { id },
    include: { vitals: true },
  });
};

export const createPatient = async (data) => {
  return await prisma.patient.create({
    data,
  });
};