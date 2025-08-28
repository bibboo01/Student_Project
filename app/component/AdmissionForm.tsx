

"use client";
import { useFormStatus } from "react-dom";
import { useActionState } from "react";
import { createStudent, updateStudent } from "../actions/studentActions";



const initialState = {
    success: "",
    error: "",
};

type Student = {
    id?: number;
    firstName: string;
    lastName: string;
    major: string;
    faculty: string;
    email: string;
    phone: string;
};

function reducer(student: Student | null) {
    return async (state: typeof initialState, formData: FormData) => {
        const data = {
            firstName: formData.get("firstName") as string,
            lastName: formData.get("lastName") as string,
            major: formData.get("major") as string,
            faculty: formData.get("faculty") as string,
            email: formData.get("email") as string,
            phone: formData.get("phone") as string,
        };
        try {
            if (student && student.id) {
                await updateStudent(student.id, data);
                return { success: "แก้ไขข้อมูลสำเร็จ", error: "" };
            } else {
                await createStudent(data);
                return { success: "บันทึกข้อมูลสำเร็จ", error: "" };
            }
        } catch {
            return { success: "", error: "เกิดข้อผิดพลาดในการบันทึกข้อมูล" };
        }
    };
}

export default function AdmissionForm({ student, onSuccess }: { student?: Student, onSuccess?: () => void }) {
    const [state, formAction] = useActionState(reducer(student ?? null), initialState);

    // เรียก onSuccess เมื่อสำเร็จ
    if (state.success && onSuccess) {
        setTimeout(() => onSuccess(), 0);
    }

    function SubmitButton() {
        const { pending } = useFormStatus();
        return (
            <button
                type="submit"
                className="mt-4 bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold px-6 py-2 rounded-lg shadow transition-all flex items-center justify-center gap-2"
                disabled={pending}
            >
                {pending && <span className="animate-spin rounded-full border-2 border-white border-t-blue-300 w-5 h-5 inline-block"></span>}
                {pending ? "กำลังบันทึก..." : student ? "บันทึกการแก้ไข" : "บันทึก"}
            </button>
        );
    }

    return (
        <form action={formAction} className="max-w-lg mx-auto p-8 bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-lg border border-blue-100">
            <h2 className="text-2xl font-extrabold mb-6 text-blue-700 text-center tracking-tight drop-shadow">{student ? "แก้ไขข้อมูลนักเรียน" : "ฟอร์มสมัครนักเรียน"}</h2>
            <div className="grid grid-cols-1 gap-4">
                <div>
                    <label className="block text-gray-700 font-medium mb-1">ชื่อจริง</label>
                    <input name="firstName" defaultValue={student?.firstName} className="border border-blue-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 rounded px-3 py-2 w-full transition" required />
                </div>
                <div>
                    <label className="block text-gray-700 font-medium mb-1">นามสกุล</label>
                    <input name="lastName" defaultValue={student?.lastName} className="border border-blue-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 rounded px-3 py-2 w-full transition" required />
                </div>
                <div>
                    <label className="block text-gray-700 font-medium mb-1">สาขา</label>
                    <input name="major" defaultValue={student?.major} className="border border-blue-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 rounded px-3 py-2 w-full transition" required />
                </div>
                <div>
                    <label className="block text-gray-700 font-medium mb-1">คณะ</label>
                    <input name="faculty" defaultValue={student?.faculty} className="border border-blue-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 rounded px-3 py-2 w-full transition" required />
                </div>
                <div>
                    <label className="block text-gray-700 font-medium mb-1">อีเมล</label>
                    <input name="email" type="email" defaultValue={student?.email} className="border border-blue-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 rounded px-3 py-2 w-full transition" required />
                </div>
                <div>
                    <label className="block text-gray-700 font-medium mb-1">เบอร์โทร</label>
                    <input name="phone" defaultValue={student?.phone} className="border border-blue-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 rounded px-3 py-2 w-full transition" required />
                </div>
                <SubmitButton />
                {state.success && (
                    <div className="fixed inset-0 flex items-center justify-center z-50">
                        <div className="bg-green-100 border border-green-400 text-green-800 px-8 py-6 rounded-lg shadow-xl text-lg font-semibold animate-fade-in">
                            {state.success}
                        </div>
                    </div>
                )}
                {state.error && (
                    <div className="fixed inset-0 flex items-center justify-center z-50">
                        <div className="bg-red-100 border border-red-400 text-red-800 px-8 py-6 rounded-lg shadow-xl text-lg font-semibold animate-fade-in">
                            {state.error}
                        </div>
                    </div>
                )}
            </div>
        </form>
    );
}

