import { FormEvent, useState } from "react";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { userApi } from "@/api/endpoints";
import { useAppDispatch, useAuth } from "@/hooks/useAuth";
import { updateUser } from "@/store/authSlice";

export default function Profile() {
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const [name, setName] = useState(user?.name ?? "");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await userApi.updateProfile({ name, ...(password ? { password } : {}) });
      dispatch(updateUser({ ...user!, name: data.data.name }));
      setPassword("");
      toast.success("Profile updated");
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-6 text-2xl font-bold">Profile</h1>
      <form onSubmit={submit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
        <Input label="Email" value={user?.email ?? ""} disabled />
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <Input label="New password (optional)" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit" loading={loading} className="w-full">Save changes</Button>
      </form>
    </div>
  );
}
