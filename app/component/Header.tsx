"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function Header() {
	const { data: session } = useSession();

	return (
		<header className="w-full bg-gradient-to-r from-blue-600 to-blue-400 shadow-lg py-6 px-4 mb-8">
			<div className="max-w-7xl mx-auto flex items-center justify-between">
				<div className="flex items-center gap-3">
					<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
						<circle cx="20" cy="20" r="20" fill="#fff" />
						<path d="M12 28v-2a4 4 0 014-4h8a4 4 0 014 4v2" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
						<circle cx="20" cy="16" r="4" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
					</svg>
					<span className="text-2xl md:text-3xl font-extrabold text-white drop-shadow">ระบบรับสมัครนักเรียน</span>
				</div>
				
				{session ? (
					<div className="flex items-center gap-4">
						<div className="text-right">
							<p className="text-white font-medium">{(session.user as { username?: string })?.username}</p>
							<p className="text-white/80 text-sm">{(session.user as { role?: string })?.role}</p>
						</div>
						<div className="flex items-center gap-2">
							<Link
								href="/profile"
								className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded text-sm transition-colors"
							>
								โปรไฟล์
							</Link>
							<button
								onClick={() => signOut({ callbackUrl: "/" })}
								className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded text-sm transition-colors"
							>
								ออกจากระบบ
							</button>
						</div>
					</div>
				) : (
					<span className="hidden md:block text-white/80 font-medium text-lg tracking-wide">Student Admission Portal</span>
				)}
			</div>
		</header>
	);
}
