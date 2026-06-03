import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { authApi } from "@/api/endpoints";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [stage, setStage] = useState<"request" | "reset">("request");
  const [loading, setLoading] = useState(false);

  const request = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authApi.forgotPassword(email);
      // In production the token is emailed. For the demo it is returned directly.
      if (data.data?.resetToken) setToken(data.data.resetToken);
      toast.success("If the account exists, a reset token was issued.");
      setStage("reset");
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? "Request failed");
    } finally {
      setLoading(false);
    }
  };

  const reset = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authApi.resetPassword(token, password);
      toast.success("Password reset. You can now log in.");
      setStage("request");
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? "Reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-sm rounded-xl border border-slate-200 bg-white p-6">
      <h1 className="mb-4 text-2xl font-bold">Reset password</h1>
      {stage === "request" ? (
        <form onSubmit={request} className="space-y-4">
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Button type="submit" loading={loading} className="w-full">Send reset token</Button>
        </form>
      ) : (
        <form onSubmit={reset} className="space-y-4">
          <Input label="Reset token" value={token} onChange={(e) => setToken(e.target.value)} required />
          <Input label="New password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <Button type="submit" loading={loading} className="w-full">Update password</Button>
        </form>
      )}
      <p className="mt-4 text-center text-sm">
        <Link to="/login" className="text-brand-600">Back to login</Link>
      </p>
    </div>
  );
}
