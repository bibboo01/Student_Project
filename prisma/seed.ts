import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function seedstudent() {
    await prisma.student.createMany({
        data: [
            {
                firstName: "John",
                lastName: "Doe",
                major: "Computer Science",
                faculty: "Science",
                email: "John@gmail.com",
                phone: "1234567890",

            }, {
                firstName: "Jane",
                lastName: "Smith",
                major: "Mathematics",
                faculty: "Science",
                email: "Jane@gmail.com",
                phone: "0987654321",
            }, {
                firstName: "Alice",
                lastName: "Johnson",
                major: "Physics",
                faculty: "Science",
                email: "Alice@gmail.com",
                phone: "1122334455",
            }
        ]
    });
}

async function main() {
    await seedstudent();
    console.log("Seeding completed.");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    })