import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi, tokenStorage } from "../../api";

function EyeIcon({ open }) {
  return open ? (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ) : (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function InputField({
  label,
  id,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  rightSlot,
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className={`text-[13px] font-medium tracking-wide transition-colors duration-200 ${
          focused ? "text-slate-200" : "text-slate-500"
        }`}
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoComplete="off"
          className={`w-full rounded-xl text-sm text-slate-100 placeholder-slate-600 bg-[#141B2F] outline-none transition-all duration-200 caret-indigo-400
            ${rightSlot ? "py-3 pl-3.5 pr-10" : "py-3 px-3.5"}
            border ${
              error
                ? "border-red-500"
                : focused
                  ? "border-indigo-500 bg-[#1A2340]"
                  : "border-slate-700"
            }`}
        />
        {rightSlot && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightSlot}
          </div>
        )}
      </div>
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}

export default function Login({ onSuccess }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.email.includes("@")) e.email = "Enter a valid email address";
    if (!form.password) e.password = "Password is required";
    return e;
  };

  const [serverError, setServerError] = useState("");

  const handleSubmit = async () => {
    const e = validate();
    setErrors(e);
    setServerError("");
    if (Object.keys(e).length) return;
    setLoading(true);
    try {
      const data = await authApi.login(form.email, form.password);
      tokenStorage.set(data.token);
      onSuccess?.(data.user);
      navigate("/"); // Redirect to home page after successful login
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-4 py-8"
      style={{
        background:
          "radial-gradient(ellipse at 20% 50%, #1A1F4E 0%, #0F1629 60%)",
      }}
    >
      {/* Ambient glow */}
      <div
        className="fixed top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(91,95,237,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="w-full max-w-md animate-[fadeUp_0.5s_ease_both]">
        {/* Gradient border */}
        <div
          className="p-px rounded-[18px] animate-[borderPulse_3s_ease-in-out_infinite]"
          style={{
            background:
              "linear-gradient(135deg, rgba(91,95,237,0.7) 0%, rgba(91,95,237,0.1) 50%, rgba(91,95,237,0.4) 100%)",
          }}
        >
          <div className="bg-[#161E35] rounded-2xl px-8 py-9">
            {/* Header */}
            <div className="mb-7">
              <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 rounded-lg px-3 py-1 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                <span
                  className="text-xs text-indigo-400 font-medium"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Welcome back
                </span>
              </div>
              <h1
                className="text-2xl font-bold text-slate-100 leading-tight mb-1.5"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Sign in to your account
              </h1>
              <p className="text-slate-500 text-sm">
                Don't have one?{" "}
                <button
                  onClick={() => navigate("/signup")}
                  className="text-indigo-400 font-medium hover:underline bg-transparent border-none cursor-pointer p-0"
                >
                  Create account
                </button>
              </p>
            </div>

            {/* Form */}
            <div className="flex flex-col gap-4">
              <InputField
                id="email"
                label="Email address"
                type="email"
                value={form.email}
                onChange={update("email")}
                placeholder="jane@company.com"
                error={errors.email}
              />

              <div>
                <InputField
                  id="password"
                  label="Password"
                  type={showPwd ? "text" : "password"}
                  value={form.password}
                  onChange={update("password")}
                  placeholder="Your password"
                  error={errors.password}
                  rightSlot={
                    <button
                      type="button"
                      onClick={() => setShowPwd((v) => !v)}
                      className="text-slate-500 hover:text-slate-300 transition-colors"
                      tabIndex={-1}
                    >
                      <EyeIcon open={showPwd} />
                    </button>
                  }
                />
                <div className="flex justify-end mt-1.5">
                  <a
                    href="#"
                    className="text-xs text-indigo-400 hover:underline"
                  >
                    Forgot password?
                  </a>
                </div>
              </div>

              {/* Server error */}
              {serverError && (
                <div className="flex items-center gap-2.5 bg-red-500/10 border border-red-500/30 rounded-xl px-3.5 py-3">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#f87171"
                    strokeWidth="2"
                    className="shrink-0"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span className="text-sm text-red-400">{serverError}</span>
                </div>
              )}

              {/* Submit */}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className={`mt-1 w-full py-3.5 px-6 rounded-xl text-white text-[15px] font-semibold flex items-center justify-center gap-2 transition-all duration-200
                  ${loading ? "bg-indigo-700 cursor-not-allowed" : "bg-indigo-500 hover:bg-indigo-600 active:scale-[0.98]"}`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in…
                  </>
                ) : (
                  "Sign in"
                )}
              </button>
            </div>

            {/* Divider */}
            <div className="my-5 flex items-center gap-3">
              <div className="flex-1 h-px bg-slate-700/60" />
              <span className="text-xs text-slate-500">or continue with</span>
              <div className="flex-1 h-px bg-slate-700/60" />
            </div>

            {/* OAuth */}
            <div className="grid grid-cols-2 gap-2.5">
              {[
                {
                  name: "Google",
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24">
                      <path
                        fill="#EA4335"
                        d="M5.27 9.77A7.2 7.2 0 0112 4.8a7.1 7.1 0 015.05 2.03l3.77-3.77A12 12 0 0012 0C7.37 0 3.35 2.62 1.27 6.47l4 3.3z"
                      />
                      <path
                        fill="#34A853"
                        d="M16.04 18.01A7.16 7.16 0 0112 19.2a7.2 7.2 0 01-6.77-4.77l-4 3.09A12 12 0 0012 24a11.94 11.94 0 008.27-3.24l-4.23-2.75z"
                      />
                      <path
                        fill="#4A90D9"
                        d="M23.5 12.27c0-.81-.07-1.6-.2-2.36H12v4.6h6.46a5.5 5.5 0 01-2.42 3.5l4.23 2.75c2.46-2.27 3.96-5.63 3.96-8.49h-.73z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.23 14.43A7.2 7.2 0 014.8 12c0-.85.15-1.67.42-2.43l-4-3.3A11.97 11.97 0 000 12c0 1.95.47 3.79 1.3 5.42l3.93-2.99z"
                      />
                    </svg>
                  ),
                },
                {
                  name: "GitHub",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="#F8FAFC"
                    >
                      <path d="M12 .3a12 12 0 00-3.79 23.4c.6.1.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.54-1.38-1.32-1.74-1.32-1.74-1.08-.74.08-.73.08-.73 1.2.09 1.83 1.23 1.83 1.23 1.06 1.82 2.79 1.3 3.47.99.1-.77.41-1.3.75-1.6-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0012 .3z" />
                    </svg>
                  ),
                },
              ].map(({ name, icon }) => (
                <button
                  key={name}
                  className="flex items-center justify-center gap-2 py-2.5 px-4 bg-[#141B2F] border border-slate-700 rounded-xl text-slate-200 text-[13px] font-medium hover:bg-[#1A2340] hover:border-slate-600 transition-all duration-200 cursor-pointer"
                >
                  {icon}
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center mt-4 text-xs text-slate-700">
          Protected by reCAPTCHA · Privacy · Terms
        </p>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes borderPulse { 0%,100% { opacity:.6; } 50% { opacity:1; } }
      `}</style>
    </div>
  );
}
