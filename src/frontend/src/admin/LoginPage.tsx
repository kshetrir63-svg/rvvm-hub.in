import { useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Lock, Shield, User } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "rvvmhub2024";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const auth = localStorage.getItem("admin_auth");
    if (auth === "authenticated") {
      navigate({ to: "/admin" });
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    // Simulate brief auth check
    await new Promise((r) => setTimeout(r, 600));
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      localStorage.setItem("admin_auth", "authenticated");
      toast.success("Welcome back, Admin!");
      navigate({ to: "/admin" });
    } else {
      setError("Invalid username or password. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center"
      style={{
        background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
      }}
    >
      {/* Card */}
      <div
        className="w-full max-w-sm rounded-xl p-8"
        style={{
          background: "#161616",
          border: "1px solid #2a2a2a",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}
      >
        {/* Header */}
        <div className="mb-8 text-center">
          <div
            className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full"
            style={{ background: "linear-gradient(135deg, #c9a84c, #f0d080)" }}
          >
            <Shield size={24} className="text-black" />
          </div>
          <h1 className="text-xl font-bold tracking-wide text-white">
            RVVM HUB
          </h1>
          <p className="mt-1 text-sm" style={{ color: "#c9a84c" }}>
            Admin Panel
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username */}
          <div>
            <label
              htmlFor="username"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider"
              style={{ color: "#a0a0a0" }}
            >
              Username
            </label>
            <div className="relative">
              <User
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: "#666" }}
              />
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                data-ocid="admin.login.username_input"
                required
                autoComplete="username"
                className="w-full rounded-lg py-2.5 pl-9 pr-3 text-sm text-white placeholder-gray-600 outline-none transition-smooth focus:ring-1"
                style={{
                  background: "#0f0f0f",
                  border: "1px solid #2a2a2a",
                  color: "white",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#c9a84c";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#2a2a2a";
                }}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider"
              style={{ color: "#a0a0a0" }}
            >
              Password
            </label>
            <div className="relative">
              <Lock
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: "#666" }}
              />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                data-ocid="admin.login.password_input"
                required
                autoComplete="current-password"
                className="w-full rounded-lg py-2.5 pl-9 pr-10 text-sm text-white placeholder-gray-600 outline-none transition-smooth focus:ring-1"
                style={{ background: "#0f0f0f", border: "1px solid #2a2a2a" }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#c9a84c";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#2a2a2a";
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: "#666" }}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p
              data-ocid="admin.login.error_state"
              className="rounded-lg px-3 py-2 text-xs"
              style={{
                background: "rgba(239,68,68,0.1)",
                color: "#f87171",
                border: "1px solid rgba(239,68,68,0.2)",
              }}
            >
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            data-ocid="admin.login.submit_button"
            className="mt-2 w-full rounded-lg py-2.5 text-sm font-semibold transition-smooth disabled:cursor-not-allowed disabled:opacity-50"
            style={{
              background: isLoading
                ? "#a08030"
                : "linear-gradient(135deg, #c9a84c, #f0d080)",
              color: "#000",
            }}
          >
            {isLoading ? "Verifying..." : "Sign In to Admin"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs" style={{ color: "#3a3a3a" }}>
          RVVM HUB Admin Portal &mdash; Authorized Access Only
        </p>
      </div>
    </div>
  );
}
