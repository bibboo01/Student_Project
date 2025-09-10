import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request: NextRequest) {
    const { username, password , roleId } = await request.json();

    if (!username || !password ) {
        return NextResponse.json({ error: "Username, password are required" }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({
        where: { username },
    });
    if (existingUser) {
        return NextResponse.json({ error: "Username already exists" }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: { username, password: hashedPassword, roleId },
    });
    return NextResponse.json(user);
}