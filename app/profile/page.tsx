import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import PasswordChangeForm from "../component/PasswordChangeForm";

export default async function ProfilePage() {
    const session = await getServerSession(authOptions);
    
    if (!session) {
        redirect("/login");
    }

    const user = session.user as { id?: string; username?: string; role?: string };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-extrabold text-blue-700 mb-2">โปรไฟล์ของฉัน</h1>
                <p className="text-gray-600">จัดการข้อมูลส่วนตัวและความปลอดภัย</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* User Information Card */}
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">ข้อมูลส่วนตัว</h2>
                        <p className="text-gray-600">ข้อมูลพื้นฐานของคุณ</p>
                    </div>
                    
                    <div className="space-y-6">
                        <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                                {user.username?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-gray-800">{user.username}</h3>
                                <p className="text-gray-600">ผู้ใช้ระบบ</p>
                            </div>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="flex justify-between items-center py-3 border-b border-gray-100">
                                <span className="text-gray-600">ชื่อผู้ใช้:</span>
                                <span className="font-medium text-gray-800">{user.username}</span>
                            </div>
                            
                            <div className="flex justify-between items-center py-3 border-b border-gray-100">
                                <span className="text-gray-600">บทบาท:</span>
                                <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
                                    user.role === 'admin' ? 'bg-red-100 text-red-800' :
                                    user.role === 'teacher' ? 'bg-blue-100 text-blue-800' :
                                    user.role === 'student' ? 'bg-green-100 text-green-800' :
                                    'bg-gray-100 text-gray-800'
                                }`}>
                                    {user.role}
                                </span>
                            </div>
                            
                            <div className="flex justify-between items-center py-3">
                                <span className="text-gray-600">รหัสผู้ใช้:</span>
                                <span className="font-mono text-sm text-gray-500">{user.id?.slice(0, 8)}...</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Password Change Card */}
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">ความปลอดภัย</h2>
                        <p className="text-gray-600">เปลี่ยนรหัสผ่านของคุณ</p>
                    </div>
                    
                    <PasswordChangeForm userId={user.id!} />
                </div>
            </div>

            {/* Additional Information */}
            <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                <h3 className="text-lg font-semibold text-blue-800 mb-3">💡 คำแนะนำการใช้งาน</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
                    <div className="flex items-start space-x-2">
                        <span className="text-blue-500">🔒</span>
                        <span>เปลี่ยนรหัสผ่านเป็นประจำเพื่อความปลอดภัย</span>
                    </div>
                    <div className="flex items-start space-x-2">
                        <span className="text-blue-500">👤</span>
                        <span>ข้อมูลส่วนตัวจะถูกเก็บรักษาอย่างปลอดภัย</span>
                    </div>
                    <div className="flex items-start space-x-2">
                        <span className="text-blue-500">🛡️</span>
                        <span>ระบบใช้การเข้ารหัสข้อมูลที่ทันสมัย</span>
                    </div>
                    <div className="flex items-start space-x-2">
                        <span className="text-blue-500">📱</span>
                        <span>สามารถเข้าถึงได้จากทุกอุปกรณ์</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
