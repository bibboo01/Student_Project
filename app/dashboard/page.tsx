import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
    const session = await getServerSession(authOptions);
    
    if (!session) {
        redirect("/login");
    }

    // ตรวจสอบ role และ redirect ไปหน้าที่เหมาะสม
    const userRole = (session.user as { username?: string; role?: string })?.role;
    
    if (userRole === "admin") {
        redirect("/admin");
    } else if (userRole === "teacher") {
        redirect("/teacher");
    } else if (userRole === "student") {
        redirect("/student");
    } else {
        // Default redirect สำหรับ role อื่นๆ
        redirect("/");
    }
}
