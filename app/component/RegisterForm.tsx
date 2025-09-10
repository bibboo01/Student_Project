"use client";

import { useState } from "react";
import { useRouter } from 'next/navigation'

type Role = { id: string; name: string };

export default function RegisterForm({ roles }: { roles: Role[] }) {
    const router = useRouter()
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);
        setMessage(null);
        setError(null);
        const form = event.currentTarget as HTMLFormElement;
        const formData = new FormData(form);
        const payload = {
            username: String(formData.get("username") || "").trim(),
            password: String(formData.get("password") || ""),
            roleId: String(formData.get("roleId") || ""),
        };
        if (!payload.username || !payload.password || !payload.roleId) {
            setError("กรอกข้อมูลให้ครบถ้วน");
            setLoading(false);
            return;
        }
        try {
            const res = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data?.error || "สมัครสมาชิกไม่สำเร็จ");
            }
            form.reset();
            setMessage("สมัครสมาชิกสำเร็จ");
            router.push('/login')
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={onSubmit} className="max-w-md mx-auto p-6 bg-white rounded-xl shadow border border-gray-200 space-y-4">
            <h1 className="text-2xl font-bold text-blue-700">สมัครสมาชิก</h1>
            <div>
                <label className="block text-sm font-medium mb-1">ชื่อผู้ใช้</label>
                <input name="username" className="w-full border rounded px-3 py-2" required />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">รหัสผ่าน</label>
                <input name="password" type="password" className="w-full border rounded px-3 py-2" required />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">สิทธิ์การใช้งาน</label>
                <select name="roleId" className="w-full border rounded px-3 py-2" required defaultValue="">
                    <option value="" disabled>-- เลือกบทบาท --</option>
                    {roles.map(r => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                    ))}
                </select>
            </div>
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded disabled:opacity-50"
            >{loading ? "กำลังสมัคร..." : "สมัครสมาชิก"}</button>
            {message && <p className="text-green-700 text-center">{message}</p>}
            {error && <p className="text-red-600 text-center">{error}</p>}
        </form>
    );
}


