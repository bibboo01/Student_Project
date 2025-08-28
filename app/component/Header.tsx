export default function Header() {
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
				<span className="hidden md:block text-white/80 font-medium text-lg tracking-wide">Student Admission Portal</span>
			</div>
		</header>
	);
}
