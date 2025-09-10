import React, { useState } from "react";

export interface Student {
    id: number;
    firstName: string;
    lastName: string;
    major: string;
    faculty: string;
    email: string;
    phone: string;
    createdAt?: string | Date | null;
}

interface StudentTableProps {
    students: Student[];
    onEdit: (student: Student) => void;
    onDelete: (studentId: number) => void;
    deletingId: number | null;
}

export default function StudentTable({ students, onEdit, onDelete, deletingId }: StudentTableProps) {
    const [page, setPage] = useState(1);
    const pageSize = 20;
    const total = students.length;
    const totalPages = Math.ceil(total / pageSize);
    const startIdx = (page - 1) * pageSize;
    const endIdx = startIdx + pageSize;
    const pageStudents = students.slice(startIdx, endIdx);

    return (
        <div className="overflow-x-auto">
            <table className="w-full border border-blue-200 rounded-lg overflow-hidden shadow-sm table-fixed">
                <colgroup>
                    <col className="w-[110px]" />
                    <col className="w-[110px]" />
                    <col className="w-[90px]" />
                    <col className="w-[90px]" />
                    <col className="w-[180px]" />
                    <col className="w-[120px]" />
                    <col className="w-[120px]" />
                    <col className="w-[140px]" />
                </colgroup>
                <thead>
                    <tr className="bg-blue-100 text-blue-800">
                        <th className="border px-2 py-2 font-semibold text-center">ชื่อจริง</th>
                        <th className="border px-2 py-2 font-semibold text-center">นามสกุล</th>
                        <th className="border px-2 py-2 font-semibold text-center">สาขา</th>
                        <th className="border px-2 py-2 font-semibold text-center">คณะ</th>
                        <th className="border px-2 py-2 font-semibold text-center">อีเมล</th>
                        <th className="border px-2 py-2 font-semibold text-center">เบอร์โทร</th>
                        <th className="border px-2 py-2 font-semibold text-center">วันที่สมัคร</th>
                        <th className="border px-2 py-2 font-semibold text-center">จัดการ</th>
                    </tr>
                </thead>
                <tbody>
                    {Array.isArray(pageStudents) && pageStudents.length > 0 ? (
                        pageStudents.map((student: Student, idx: number) => (
                            <tr key={student.id} className={idx % 2 === 0 ? "bg-white" : "bg-blue-50"}>
                                <td className="border px-2 py-2 text-center truncate">{student.firstName}</td>
                                <td className="border px-2 py-2 text-center truncate">{student.lastName}</td>
                                <td className="border px-2 py-2 text-center truncate">{student.major}</td>
                                <td className="border px-2 py-2 text-center truncate">{student.faculty}</td>
                                <td className="border px-2 py-2 text-center truncate">{student.email}</td>
                                <td className="border px-2 py-2 text-center truncate">{student.phone}</td>
                                <td className="border px-2 py-2 text-center truncate">{student.createdAt ? new Date(student.createdAt).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' }) : '-'}</td>
                                <td className="border px-2 py-2 text-center">
                                    <button className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-3 py-1 rounded mr-2 shadow-sm transition-all" onClick={() => onEdit(student)}>แก้ไข</button>
                                    <button
                                        className={`bg-red-500 hover:bg-red-600 text-white font-semibold px-3 py-1 rounded shadow-sm transition-all ${deletingId === student.id ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        onClick={() => onDelete(student.id)}
                                        disabled={deletingId === student.id}
                                    >
                                        {deletingId === student.id ? 'กำลังลบ...' : 'ลบ'}
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={8} className="text-center py-6 text-gray-500">ไม่พบข้อมูลนักเรียน</td>
                        </tr>
                    )}
                </tbody>
            </table>
            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-4">
                    <button
                        className="px-3 py-1 rounded bg-blue-100 text-blue-700 font-semibold disabled:opacity-50"
                        onClick={() => setPage(page - 1)}
                        disabled={page === 1}
                    >
                        ก่อนหน้า
                    </button>
                    <span className="mx-2 text-gray-700">หน้า {page} / {totalPages}</span>
                    <button
                        className="px-3 py-1 rounded bg-blue-100 text-blue-700 font-semibold disabled:opacity-50"
                        onClick={() => setPage(page + 1)}
                        disabled={page === totalPages}
                    >
                        ถัดไป
                    </button>
                </div>
            )}
        </div>
    );
}
