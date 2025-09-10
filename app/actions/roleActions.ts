
'use server';

import { prisma } from "@/lib/prisma";

export async function getRoles() {
    try {
        const roles = await prisma.role.findMany();
        return roles;
    } catch (error) {
        console.error("Error fetching roles:", error);
        throw error;
    }
}

export async function createRole(name: string) {
    try {
        const role = await prisma.role.create({ data: { name } });
        return role;
    } catch (error) {
        console.error("Error creating role:", error);
        throw error;
    }
}

export async function deleteRole(id: string) {
    try {
        const role = await prisma.role.delete({ where: { id } });
        return role;
    } catch (error) {
        console.error("Error deleting role:", error);
        throw error;
    }
}

