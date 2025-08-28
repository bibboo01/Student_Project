
'use server';

import { PrismaClient } from "@prisma/client";

// ฟังก์ชัน Server Action สำหรับสร้าง student
export async function createStudent({ firstName, lastName, major, faculty, email, phone }: {
    firstName: string;
    lastName: string;
    major: string;
    faculty: string;
    email: string;
    phone: string;
}) {
    const prisma = new PrismaClient();
    try {
        const newStudent = await prisma.student.create({
            data: { firstName, lastName, major, faculty, email, phone },
        });
        return newStudent;
    } catch (error) {
        console.error("Error creating student:", error);
        throw error;
    } finally {
        await prisma.$disconnect();
    }
}


// ฟังก์ชัน Server Action สำหรับดึง student ทั้งหมด
export async function getStudents() {
    const prisma = new PrismaClient();
    try {
        const students = await prisma.student.findMany({
            orderBy: { createdAt: "desc" },
        });
        return students;
    } catch (error) {
        console.error("Error fetching students:", error);
        throw error;
    } finally {
        await prisma.$disconnect();
    }
}

export async function deleteStudent(id: number) {
    const prisma = new PrismaClient();
    try {
        await prisma.student.delete({
            where: { id },
        });
    } catch (error) {
        console.error("Error deleting student:", error);
        throw error;
    } finally {
        await prisma.$disconnect();
    }
}

export async function updateStudent(id: number, data: {
    firstName?: string;
    lastName?: string;
    major?: string;
    faculty?: string;
    email?: string;
    phone?: string;
}) {
    const prisma = new PrismaClient();
    try {
        const updatedStudent = await prisma.student.update({
            where: { id },
            data,
        });
        return updatedStudent;
    } catch (error) {
        console.error("Error updating student:", error);
        throw error;
    } finally {
        await prisma.$disconnect();
    }
}
