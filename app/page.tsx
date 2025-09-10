

import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="bg-gradient-to-br from-white to-blue-50 rounded-xl border border-blue-100 p-8 shadow">
        <h1 className="text-3xl font-extrabold text-blue-700 mb-4 text-center">ยินดีต้อนรับ</h1>
        <p className="text-gray-700 mb-6 text-center">ระบบรับสมัครนักเรียน</p>
        <div className="flex justify-center">
          <Link href="/login" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded">เข้าสู่ระบบ</Link>
        </div>
      </div>
    </div>
  );
}
