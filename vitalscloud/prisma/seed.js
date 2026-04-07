import { PrismaClient } from "@prisma/client";
import "dotenv/config";

const prisma = new PrismaClient();

async function main() {
  await prisma.patient.create({
    data: {
      name: "John Doe",
      age: 45,
      vitals: {
        create: [
          { heartRate: 72, oxygen: 98, temperature: 36.5 },
          { heartRate: 80, oxygen: 97, temperature: 36.8 },
        ],
      },
    },
  });

  console.log("Database seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });