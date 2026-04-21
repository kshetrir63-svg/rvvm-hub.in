import { c as createLucideIcon, f as useNavigate, r as reactExports, j as jsxRuntimeExports, k as Shield, i as ue } from "./index-D_1rkMg6.js";
import { U as User } from "./user-mW91aQWg.js";
import { E as EyeOff } from "./eye-off-CYzFswhD.js";
import { E as Eye } from "./eye-MfcZLBHZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode);
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "rvvmhub2024";
function AdminLoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  reactExports.useEffect(() => {
    const auth = localStorage.getItem("admin_auth");
    if (auth === "authenticated") {
      navigate({ to: "/admin" });
    }
  }, [navigate]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      localStorage.setItem("admin_auth", "authenticated");
      ue.success("Welcome back, Admin!");
      navigate({ to: "/admin" });
    } else {
      setError("Invalid username or password. Please try again.");
      setIsLoading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex min-h-screen flex-col items-center justify-center",
      style: {
        background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "w-full max-w-sm rounded-xl p-8",
          style: {
            background: "#161616",
            border: "1px solid #2a2a2a",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full",
                  style: { background: "linear-gradient(135deg, #c9a84c, #f0d080)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 24, className: "text-black" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold tracking-wide text-white", children: "RVVM HUB" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm", style: { color: "#c9a84c" }, children: "Admin Panel" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "username",
                    className: "mb-1.5 block text-xs font-medium uppercase tracking-wider",
                    style: { color: "#a0a0a0" },
                    children: "Username"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    User,
                    {
                      size: 15,
                      className: "absolute left-3 top-1/2 -translate-y-1/2",
                      style: { color: "#666" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "username",
                      type: "text",
                      value: username,
                      onChange: (e) => setUsername(e.target.value),
                      placeholder: "Enter username",
                      "data-ocid": "admin.login.username_input",
                      required: true,
                      autoComplete: "username",
                      className: "w-full rounded-lg py-2.5 pl-9 pr-3 text-sm text-white placeholder-gray-600 outline-none transition-smooth focus:ring-1",
                      style: {
                        background: "#0f0f0f",
                        border: "1px solid #2a2a2a",
                        color: "white"
                      },
                      onFocus: (e) => {
                        e.currentTarget.style.borderColor = "#c9a84c";
                      },
                      onBlur: (e) => {
                        e.currentTarget.style.borderColor = "#2a2a2a";
                      }
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "password",
                    className: "mb-1.5 block text-xs font-medium uppercase tracking-wider",
                    style: { color: "#a0a0a0" },
                    children: "Password"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Lock,
                    {
                      size: 15,
                      className: "absolute left-3 top-1/2 -translate-y-1/2",
                      style: { color: "#666" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "password",
                      type: showPassword ? "text" : "password",
                      value: password,
                      onChange: (e) => setPassword(e.target.value),
                      placeholder: "Enter password",
                      "data-ocid": "admin.login.password_input",
                      required: true,
                      autoComplete: "current-password",
                      className: "w-full rounded-lg py-2.5 pl-9 pr-10 text-sm text-white placeholder-gray-600 outline-none transition-smooth focus:ring-1",
                      style: { background: "#0f0f0f", border: "1px solid #2a2a2a" },
                      onFocus: (e) => {
                        e.currentTarget.style.borderColor = "#c9a84c";
                      },
                      onBlur: (e) => {
                        e.currentTarget.style.borderColor = "#2a2a2a";
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setShowPassword(!showPassword),
                      className: "absolute right-3 top-1/2 -translate-y-1/2",
                      style: { color: "#666" },
                      "aria-label": showPassword ? "Hide password" : "Show password",
                      children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 15 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 15 })
                    }
                  )
                ] })
              ] }),
              error && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  "data-ocid": "admin.login.error_state",
                  className: "rounded-lg px-3 py-2 text-xs",
                  style: {
                    background: "rgba(239,68,68,0.1)",
                    color: "#f87171",
                    border: "1px solid rgba(239,68,68,0.2)"
                  },
                  children: error
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "submit",
                  disabled: isLoading,
                  "data-ocid": "admin.login.submit_button",
                  className: "mt-2 w-full rounded-lg py-2.5 text-sm font-semibold transition-smooth disabled:cursor-not-allowed disabled:opacity-50",
                  style: {
                    background: isLoading ? "#a08030" : "linear-gradient(135deg, #c9a84c, #f0d080)",
                    color: "#000"
                  },
                  children: isLoading ? "Verifying..." : "Sign In to Admin"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-center text-xs", style: { color: "#3a3a3a" }, children: "RVVM HUB Admin Portal — Authorized Access Only" })
          ]
        }
      )
    }
  );
}
export {
  AdminLoginPage as default
};
