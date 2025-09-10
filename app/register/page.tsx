import { getRoles } from "../actions/roleActions";
import RegisterForm from "../component/RegisterForm";

export default async function RegisterPage() {
	const roles = await getRoles();
	return (
		<div className="max-w-4xl mx-auto p-6">
			<RegisterForm roles={roles} />
		</div>
	);
}

