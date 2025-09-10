
"use client";
import { useState } from "react";
import { deleteStudent } from "../actions/studentActions";
import AdmissionForm from "../component/AdmissionForm";
import StudentTable, { Student } from "../component/StudentTable";
import { useRouter } from "next/navigation";
import ConfirmDeleteModal from "./ConfirmDelete";


export default function StudentList({ students }: { students: Student[] }) {
    const [showForm, setShowForm] = useState(false);
    const [editStudent, setEditStudent] = useState<Student | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
    const router = useRouter();

    const handleAdd = () => {
        setEditStudent(null);
        setShowForm(true);
    };

    const handleDelete = async (id: number) => {
        setDeletingId(id);
        try {
            await deleteStudent(id);
            window.location.reload(); // reload เพื่ออัปเดตรายการ
        } catch {
            alert("เกิดข้อผิดพลาดในการลบข้อมูล");
        } finally {
            setDeletingId(null);
            setConfirmDeleteId(null);
        }
    };

    const handleEdit = (student: Student) => {
        setEditStudent(student);
        setShowForm(true);
    };

    const handleClose = () => {
        setShowForm(false);
        setEditStudent(null);
    };

    // ปิดฟอร์มและรีเฟรชข้อมูลหลังบันทึก/แก้ไข
    const handleFormSuccess = () => {
        setShowForm(false);
        setEditStudent(null);
        router.refresh();
    };

    return (
        <div className="max-w-7xl mx-auto mt-10 p-6 bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-lg border border-blue-100">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-extrabold text-blue-700 tracking-tight drop-shadow">รายชื่อนักเรียน</h2>
                <button className="bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white font-semibold px-5 py-2 rounded-lg shadow transition-all" onClick={handleAdd}>+ เพิ่มนักเรียน</button>
            </div>
            {showForm && (
                <>
                    {/* Backdrop */}
                    <div className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm transition-all" />
                    {/* Modal */}
                    <div className="fixed inset-0 z-[70] flex items-center justify-center">
                        <div className="relative w-full max-w-lg mx-auto">
                            <div className="p-0">
                                <button onClick={handleClose} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 text-2xl z-10">✕</button>
                                <AdmissionForm student={editStudent || undefined} onSuccess={handleFormSuccess} />
                            </div>
                        </div>
                    </div>
                </>
            )}
            <StudentTable
                students={students}
                onEdit={handleEdit}
                onDelete={(id) => setConfirmDeleteId(id)}
                deletingId={deletingId}
            />
            <ConfirmDeleteModal
                open={confirmDeleteId !== null}
                onConfirm={() => handleDelete(confirmDeleteId!)}
                onCancel={() => setConfirmDeleteId(null)}
                loading={deletingId === confirmDeleteId}
                message="คุณต้องการลบข้อมูลนักเรียนนี้หรือไม่?"
            />
        </div>
    );
}