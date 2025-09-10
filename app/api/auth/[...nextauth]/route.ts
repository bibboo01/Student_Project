import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import type { Session, User } from "next-auth";
import type { JWT } from "next-auth/jwt";

type AppUserPayload = {
    id: string;
    username: string;
    role: string;
};

type AugmentedJWT = JWT & Partial<AppUserPayload>;

function isAppUserPayload(value: unknown): value is AppUserPayload {
    if (typeof value !== "object" || value === null) return false;
    const obj = value as Record<string, unknown>;
    return (
        typeof obj.id === "string" &&
        typeof obj.username === "string" &&
        typeof obj.role === "string"
    );
}

export const authOptions = {
    session: { strategy: 'jwt' as const }, // ใช้JWT ในคุกกี้
    providers: [
        CredentialsProvider({
            name: 'credentials',
            credentials: {
                username: { label: 'Username', type: 'text' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                // 1) ค้นหาผู้ใช้
                const user = await prisma.user.findUnique({
                    where: { username: credentials?.username },
                    include: { role: true },
                })
                if (!user) return null
                // 2) ตรวจรหัสผ่าน
                const ok = await bcrypt.compare(credentials!.password, user.password)
                if (!ok) return null
                // 3) คืนเฉพาะข้อมูลจําเป็น (ห้ามคืน password)
                const payload: AppUserPayload = { id: user.id, username: user.username, role: user.role.name }
                return payload
            },
        }),
    ],
    callbacks: {
        // เพิ่มฟิลด์ลงใน JWT ตอน login สําเร็จ
        async jwt({ token, user }: { token: JWT; user?: User | AppUserPayload | null }) {
            const t = token as AugmentedJWT
            if (user) {
                if (isAppUserPayload(user)) {
                    t.id = user.id
                    t.username = user.username
                    t.role = user.role
                } else {
                    if (typeof (user as User).id !== "undefined") t.id = String((user as User).id)
                    if (typeof (user as User).name === "string") t.username = (user as User).name!
                }
            }
            return t as JWT
        },
        // ส่งต่อฟิลด์จาก token → session (client จะอ่านจาก session.user)
        async session({ session, token }: { session: Session; token: JWT }) {
            const t = token as AugmentedJWT
            session.user = {
                ...(session.user || {}),
                id: t.id as string,
                username: t.username as string,
                role: t.role as string,
            } as Session["user"] & AppUserPayload
            return session
        },
    },
    secret: process.env.NEXTAUTH_SECRET,
}
const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }