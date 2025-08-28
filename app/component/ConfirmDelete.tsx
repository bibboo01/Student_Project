import React from "react";

interface ConfirmDeleteModalProps {
    open: boolean;
    onConfirm: () => void;
    onCancel: () => void;
    loading?: boolean;
    message?: string;
}

export default function ConfirmDeleteModal({
    open,
    onConfirm,
    onCancel,
    loading = false,
    message = "คุณต้องการลบข้อมูลนี้หรือไม่?",
}: ConfirmDeleteModalProps) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
            <div className="relative z-10 bg-white rounded-xl shadow-xl p-8 max-w-sm w-full flex flex-col items-center">
                <div className="text-xl font-bold text-red-600 mb-2">ยืนยันการลบ</div>
                <div className="mb-6 text-gray-700 text-center">{message}</div>
                <div className="flex gap-4">
                    <button
                        className="bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-2 rounded-lg shadow"
                        onClick={onConfirm}
                        disabled={loading}
                    >
                        {loading ? 'กำลังลบ...' : 'ยืนยัน'}
                    </button>
                    <button
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold px-5 py-2 rounded-lg shadow"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        ยกเลิก
                    </button>
                </div>
            </div>
        </div>
    );
}
