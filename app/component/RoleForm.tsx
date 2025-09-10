

import { getRoles, createRole, deleteRole } from "../actions/roleActions";
import { revalidatePath } from "next/cache";

export default async function RoleForm() {
    const roles = await getRoles();

    async function addRole(formData: FormData) {
        "use server";
        const name = String(formData.get("name") || "").trim();
        if (!name) return;
        await createRole(name);
        revalidatePath("/");
    }

    return (
        <div className="max-w-xl mx-auto p-6 bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-lg border border-blue-100">
            <h2 className="text-2xl font-extrabold mb-4 text-blue-700">จัดการบทบาท</h2>

            <form action={addRole} className="flex items-center gap-3 mb-6">
                <input
                    name="name"
                    placeholder="ชื่อบทบาทใหม่"
                    className="flex-1 border border-blue-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 rounded px-3 py-2 transition"
                    required
                />
                <button
                    type="submit"
                    className="bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold px-4 py-2 rounded-lg shadow"
                >เพิ่ม</button>
            </form>

            <div className="bg-white rounded-lg border border-blue-100 overflow-hidden">
                <div className="px-4 py-2 bg-blue-100 text-blue-800 font-semibold">รายการบทบาท</div>
                <ul className="divide-y divide-blue-100">
                    {roles?.length ? roles.map((r: { id: string; name: string }) => (
                        <li key={r.id} className="px-4 py-2 flex items-center justify-between">
                            <span className="text-gray-800">{r.name}</span>
                            <form
                                action={async () => {
                                    "use server";
                                    await deleteRole(r.id);
                                    revalidatePath("/");
                                }}
                            >
                                <button
                                    type="submit"
                                    className="px-3 py-1 rounded bg-red-500 hover:bg-red-600 text-white text-sm"
                                >ลบ</button>
                            </form>
                        </li>
                    )) : (
                        <li className="px-4 py-4 text-gray-500">ยังไม่มีบทบาท</li>
                    )}
                </ul>
            </div>
        </div>
    );
}

