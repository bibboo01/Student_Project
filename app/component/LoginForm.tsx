"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";


export default function LoginForm() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);
        setError(null);
        const form = event.currentTarget as HTMLFormElement;
        const formData = new FormData(form);
        const username = String(formData.get("username") || "").trim();
        const password = String(formData.get("password") || "");
        if (!username || !password) {
            setError("กรอกข้อมูลให้ครบถ้วน");
            setLoading(false);
            return;
        }
        const res = await signIn("credentials", {
            username,
            password,
            redirect: false,
        });
        if (res?.error) {
            setError("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
            setLoading(false);
        } else if (res?.ok) {
            // Login สำเร็จ - ตรวจสอบ role และ redirect
            window.location.href = "/dashboard";
        }
    }

    return (
        <form onSubmit={onSubmit} className="max-w-md mx-auto p-6 bg-white rounded-xl shadow border border-gray-200 space-y-4">
            <h1 className="text-2xl font-bold text-blue-700 text-center">เข้าสู่ระบบ</h1>
            <div>
                <label className="block text-sm font-medium mb-1">ชื่อผู้ใช้</label>
                <input name="username" className="w-full border rounded px-3 py-2" required />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">รหัสผ่าน</label>
                <input name="password" type="password" className="w-full border rounded px-3 py-2" required />
            </div>
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded disabled:opacity-50"
            >{loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}</button>

            {error && <p className="text-red-600 text-center">{error}</p>}

            <p className="text-center text-sm text-gray-600">
                ยังไม่มีบัญชี?{" "}
                <Link href="/register" className="text-blue-600 hover:underline">
                    สมัครสมาชิก
                </Link>
            </p>
        </form>
    );
}


