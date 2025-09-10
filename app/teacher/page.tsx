import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { getStudents } from "../actions/studentActions";
import StudentList from "../component/StudentList";

export default async function TeacherPage() {
    const session = await getServerSession(authOptions);
    
    if (!session) {
        redirect("/login");
    }

    const userRole = (session.user as { username?: string; role?: string })?.role;
    if (userRole !== "teacher") {
        redirect("/dashboard");
    }

    const students = await getStudents();

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-extrabold text-blue-700 mb-2">หน้าครู</h1>
                <p className="text-gray-600">ยินดีต้อนรับ {(session.user as { username?: string })?.username}</p>
            </div>
            
            <StudentList students={students} />
        </div>
    );
}
