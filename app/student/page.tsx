import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function StudentPage() {
    const session = await getServerSession(authOptions);
    
    if (!session) {
        redirect("/login");
    }

    const userRole = (session.user as { username?: string; role?: string })?.role;
    if (userRole !== "student") {
        redirect("/dashboard");
    }

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="bg-gradient-to-br from-white to-blue-50 rounded-xl border border-blue-100 p-8 shadow">
                <h1 className="text-3xl font-extrabold text-blue-700 mb-4">หน้าสำหรับนักเรียน</h1>
                <p className="text-gray-600 mb-6">ยินดีต้อนรับ {(session.user as { username?: string })?.username}</p>
                <p className="text-gray-700">คุณสามารถดูข้อมูลส่วนตัวและจัดการข้อมูลได้ที่นี่</p>
            </div>
        </div>
    );
}
