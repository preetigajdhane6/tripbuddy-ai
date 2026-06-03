import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Users, Map, Star, Briefcase } from "lucide-react";
import Spinner from "@/components/ui/Spinner";
import Button from "@/components/ui/Button";
import { api } from "@/api/axios";
import type { User } from "@/types";

interface Analytics {
  totals: { users: number; trips: number; destinations: number; reviews: number };
  tripsByStatus: { status: string; count: number }[];
}

export default function Admin() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const [a, u] = await Promise.all([api.get("/admin/analytics"), api.get("/admin/users")]);
      setAnalytics(a.data.data);
      setUsers(u.data.data);
    } catch {
      toast.error("Failed to load admin data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const toggleRole = async (u: User) => {
    const role = u.role === "ADMIN" ? "USER" : "ADMIN";
    await api.patch(`/admin/users/${u.id}/role`, { role });
    setUsers((list) => list.map((x) => (x.id === u.id ? { ...x, role } : x)));
    toast.success(`Role set to ${role}`);
  };

  const removeUser = async (id: string) => {
    if (!confirm("Delete this user?")) return;
    await api.delete(`/admin/users/${id}`);
    setUsers((list) => list.filter((x) => x.id !== id));
    toast.success("User deleted");
  };

  if (loading) return <Spinner label="Loading admin dashboard..." />;

  const cards = [
    { icon: Users, label: "Users", value: analytics?.totals.users },
    { icon: Briefcase, label: "Trips", value: analytics?.totals.trips },
    { icon: Map, label: "Destinations", value: analytics?.totals.destinations },
    { icon: Star, label: "Reviews", value: analytics?.totals.reviews },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Admin dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl border border-slate-200 bg-white p-5">
            <c.icon className="h-6 w-6 text-brand-600" />
            <p className="mt-2 text-2xl font-bold">{c.value ?? 0}</p>
            <p className="text-sm text-slate-500">{c.label}</p>
          </div>
        ))}
      </div>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Users</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-slate-500">
              <tr>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Role</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-slate-100">
                  <td className="px-4 py-2">{u.name}</td>
                  <td className="px-4 py-2">{u.email}</td>
                  <td className="px-4 py-2">{u.role}</td>
                  <td className="px-4 py-2">
                    <div className="flex gap-2">
                      <Button variant="secondary" onClick={() => toggleRole(u)}>Toggle role</Button>
                      <Button variant="danger" onClick={() => removeUser(u.id)}>Delete</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
