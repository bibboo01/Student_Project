import Link from "next/link";

export default function UnauthorizedPage() {
    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl border border-red-200 p-8 shadow text-center">
                <div className="mb-6">
                    <svg className="mx-auto h-16 w-16 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                </div>
                <h1 className="text-3xl font-extrabold text-red-700 mb-4">ไม่ได้รับอนุญาต</h1>
                <p className="text-red-600 mb-6">คุณไม่มีสิทธิ์เข้าถึงหน้านี้</p>
                <div className="space-x-4">
                    <Link 
                        href="/" 
                        className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded"
                    >
                        กลับหน้าหลัก
                    </Link>
                    <Link 
                        href="/login" 
                        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded"
                    >
                        เข้าสู่ระบบใหม่
                    </Link>
                </div>
            </div>
        </div>
    );
}
