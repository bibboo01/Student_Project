export default function Footer() {
	return (
		<footer className="w-full bg-gradient-to-r from-blue-400 to-blue-600 py-4 mt-10 shadow-inner fixed bottom-0 left-0 z-50">
			<div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 text-white/90">
				<span className="text-sm">&copy; {new Date().getFullYear()} ระบบรับสมัครนักเรียน</span>
				<span className="text-xs mt-2 md:mt-0">พัฒนาโดยทีมงานโรงเรียน | For demonstration only</span>
			</div>
		</footer>
	);
}
