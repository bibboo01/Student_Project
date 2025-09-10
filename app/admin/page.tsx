import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import RoleForm from "../component/RoleForm";
import { getStudents } from "../actions/studentActions";
import StudentList from "../component/StudentList";
import { getUsers } from "../actions/userActions";
import UserList from "../component/UserList";

export default async function AdminPage() {
    const session = await getServerSession(authOptions);
    
    if (!session) {
        redirect("/login");
    }

    const userRole = (session.user as { username?: string; role?: string })?.role;
    if (userRole !== "admin") {
        redirect("/dashboard");
    }

    const students = await getStudents();
    const usersResult = await getUsers();
    const users = usersResult.success && usersResult.users ? usersResult.users : [];

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-extrabold text-blue-700 mb-2">หน้าแอดมิน</h1>
                <p className="text-gray-600">ยินดีต้อนรับ {(session.user as { username?: string })?.username}</p>
            </div>
            
            <div className="space-y-8">
                <RoleForm />
                <UserList users={users} />
                <StudentList students={students} />
            </div>
        </div>
    );
}
