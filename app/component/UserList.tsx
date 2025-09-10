"use client";

import { useState } from "react";
import { deleteUser } from "../actions/userActions";
import UserForm from "./UserForm";
import UserTable, { User } from "./UserTable";
import { useRouter } from "next/navigation";
import ConfirmDeleteModal from "./ConfirmDelete";

export default function UserList({ users }: { users: User[] }) {
    const [showForm, setShowForm] = useState(false);
    const [editUser, setEditUser] = useState<User | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
    const router = useRouter();

    const handleEdit = (user: User) => {
        setEditUser(user);
        setShowForm(true);
    };

    const handleDelete = async (userId: string) => {
        setDeletingId(userId);
        try {
            const result = await deleteUser(userId);
            if (result.success) {
                router.refresh();
            } else {
                alert(result.error || "เกิดข้อผิดพลาดในการลบข้อมูล");
            }
        } catch (error) {
            console.error('Error deleting user:', error);
            alert("เกิดข้อผิดพลาดในการลบข้อมูล");
        } finally {
            setDeletingId(null);
            setConfirmDeleteId(null);
        }
    };

    const handleClose = () => {
        setShowForm(false);
        setEditUser(null);
    };

    const handleFormSuccess = () => {
        setShowForm(false);
        setEditUser(null);
        router.refresh();
    };

    return (
        <div className="max-w-7xl mx-auto mt-10 p-6 bg-gradient-to-br from-white to-purple-50 rounded-xl shadow-lg border border-purple-100">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-extrabold text-purple-700 tracking-tight drop-shadow">จัดการผู้ใช้</h2>
                <div className="text-sm text-gray-600">
                    รวม {users.length} ผู้ใช้
                </div>
            </div>
            
            {showForm && editUser && (
                <>
                    {/* Backdrop */}
                    <div className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm transition-all" />
                    {/* Modal */}
                    <div className="fixed inset-0 z-[70] flex items-center justify-center">
                        <div className="relative w-full max-w-lg mx-auto">
                            <div className="p-0">
                                <button 
                                    onClick={handleClose} 
                                    className="absolute top-2 right-2 text-gray-400 hover:text-red-500 text-2xl z-10"
                                >
                                    ✕
                                </button>
                                <UserForm 
                                    user={editUser} 
                                    onSuccess={handleFormSuccess} 
                                    onCancel={handleClose}
                                />
                            </div>
                        </div>
                    </div>
                </>
            )}
            
            <UserTable
                users={users}
                onEdit={handleEdit}
                onDelete={(userId) => setConfirmDeleteId(userId)}
                deletingId={deletingId}
            />
            
            <ConfirmDeleteModal
                open={confirmDeleteId !== null}
                onConfirm={() => handleDelete(confirmDeleteId!)}
                onCancel={() => setConfirmDeleteId(null)}
                loading={deletingId === confirmDeleteId}
                message="คุณต้องการลบผู้ใช้นี้หรือไม่? การดำเนินการนี้ไม่สามารถยกเลิกได้"
            />
        </div>
    );
}
