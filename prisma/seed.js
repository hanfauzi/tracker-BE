const { PrismaClient } = require("./../src/generated/prisma");
const prisma = new PrismaClient();

const taskTemplates = [
  {
    name: "Merapikan Kasur",
    iconUrl: "/icons/bed.jpg",
    category: "Kebersihan",
  },
  {
    name: "Menyapu Lantai",
    iconUrl: "/icons/broom.jpg",
    category: "Kebersihan",
  },
  { name: "Mengerjakan PR", iconUrl: "/icons/book.jpg", category: "Belajar" },
  {
    name: "Menyikat Gigi",
    iconUrl: "/icons/toothbrush.jpg",
    category: "Kebersihan Diri",
  },
  { name: "Mandi", iconUrl: "/icons/bath.jpg", category: "Kebersihan Diri" },
];

async function main() {
  await prisma.taskTemplate.createMany({ data: taskTemplates });
}
main()
  .catch((error) => {
    console.log(error);
  })
  .finally(async () => await prisma.$disconnect());
