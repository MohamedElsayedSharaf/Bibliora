import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../../api";

const strengthColors = [
  "text-red-400",
  "text-orange-400",
  "text-yellow-400",
  "text-green-400",
];
const strengthLabels = ["Weak", "Fair", "Good", "Strong"];
const barColors = [
  "bg-red-400",
  "bg-orange-400",
  "bg-yellow-400",
  "bg-green-400",
];

function PasswordStrength({ password }) {
  const checks = [
    { label: "8+ chars", pass: password.length >= 8 },
    { label: "Uppercase", pass: /[A-Z]/.test(password) },
    { label: "Number", pass: /\d/.test(password) },
    { label: "Symbol", pass: /[^A-Za-z0-9]/.test(password) },
  ];
  const score = checks.filter((c) => c.pass).length;
  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-0.5 flex-1 rounded-full transition-all duration-300 ${
              i < score ? barColors[score - 1] : "bg-slate-700"
            }`}
          />
        ))}
      </div>
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex gap-3 flex-wrap">
          {checks.map((c) => (
            <span
              key={c.label}
              className={`text-[11px] flex items-center gap-1 transition-colors duration-200 ${
                c.pass ? "text-green-400" : "text-slate-500"
              }`}
            >
              <span>{c.pass ? "✓" : "·"}</span>
              {c.label}
            </span>
          ))}
        </div>
        {score > 0 && (
          <span
            className={`text-[11px] font-semibold ${strengthColors[score - 1]}`}
          >
            {strengthLabels[score - 1]}
          </span>
        )}
      </div>
    </div>
  );
}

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

export default function Signup({ onSuccess }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const navigate = useNavigate();
  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "First name is required";
    if (!form.lastName.trim()) e.lastName = "Last name is required";
    if (!form.email.includes("@")) e.email = "Enter a valid email address";
    if (form.password.length < 8)
      e.password = "Password must be at least 8 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords don't match";
    if (!agreed) e.agreed = "You must agree to the terms";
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
      const data = await authApi.signup(
        form.firstName,
        form.lastName,
        form.email,
        form.password,
        form.confirm,
      );
      setSuccess(true);
      onSuccess?.({
        firstName: form.firsName,
        lastName: form.lastName,
        email: form.email,
      });
      navigate("/login")
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-[#0F1629] px-4 py-8"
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
        {/* Gradient border wrapper */}
        <div
          className="p-px rounded-[18px] animate-[borderPulse_3s_ease-in-out_infinite]"
          style={{
            background:
              "linear-gradient(135deg, rgba(91,95,237,0.7) 0%, rgba(91,95,237,0.1) 50%, rgba(91,95,237,0.4) 100%)",
          }}
        >
          <div className="bg-[#161E35] rounded-2xl px-8 py-9">
            {success ? (
              /* ── Success State ── */
              <div className="text-center py-5 animate-[fadeUp_0.4s_ease_both]">
                <div className="w-16 h-16 rounded-full border-2 border-green-400 bg-green-400/10 flex items-center justify-center mx-auto mb-5">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#4CAF7D"
                    strokeWidth="2.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h2
                  className="text-2xl font-bold text-slate-100 mb-2.5"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Account created
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Welcome aboard, {form.firstName}. Check your inbox to verify
                  your email.
                </p>
              </div>
            ) : (
              <>
                {/* ── Header ── */}
                <div className="mb-7">
                  <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 rounded-lg px-3 py-1 mb-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    <span
                      className="text-xs text-indigo-400 font-medium"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      Free forever
                    </span>
                  </div>
                  <h1
                    className="text-2xl font-bold text-slate-100 leading-tight mb-1.5"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Create your account
                  </h1>
                  <p className="text-slate-500 text-sm">
                    Already have one?{" "}
                    <button
                      onClick={() => navigate("/login")}
                      className="text-indigo-400 font-medium hover:underline bg-transparent border-none cursor-pointer p-0"
                    >
                      Sign in
                    </button>
                  </p>
                </div>

                {/* ── Form ── */}
                <div className="flex flex-col gap-4">
                  {/* First / Last name row */}
                  <div className="grid grid-cols-2 gap-3">
                    <InputField
                      id="firstName"
                      label="First name"
                      value={form.firstName}
                      onChange={update("firstName")}
                      placeholder="Jane"
                      error={errors.firstName}
                    />
                    <InputField
                      id="lastName"
                      label="Last name"
                      value={form.lastName}
                      onChange={update("lastName")}
                      placeholder="Smith"
                      error={errors.lastName}
                    />
                  </div>

                  <InputField
                    id="email"
                    label="Email address"
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="jane@company.com"
                    error={errors.email}
                  />

                  {/* Password */}
                  <div>
                    <InputField
                      id="password"
                      label="Password"
                      type={showPwd ? "text" : "password"}
                      value={form.password}
                      onChange={update("password")}
                      placeholder="Min. 8 characters"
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
                    <PasswordStrength password={form.password} />
                  </div>

                  {/* Confirm password */}
                  <InputField
                    id="confirm"
                    label="Confirm password"
                    type={showConfirm ? "text" : "password"}
                    value={form.confirm}
                    onChange={update("confirm")}
                    placeholder="Repeat your password"
                    error={errors.confirm}
                    rightSlot={
                      <button
                        type="button"
                        onClick={() => setShowConfirm((v) => !v)}
                        className="text-slate-500 hover:text-slate-300 transition-colors"
                        tabIndex={-1}
                      >
                        <EyeIcon open={showConfirm} />
                      </button>
                    }
                  />

                  {/* Terms checkbox */}
                  <div>
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <div
                        onClick={() => setAgreed((v) => !v)}
                        className={`mt-0.5 w-4 h-4 rounded shrink-0 flex items-center justify-center transition-all duration-200 cursor-pointer border
                          ${errors.agreed ? "border-red-500" : agreed ? "border-indigo-500 bg-indigo-500" : "border-slate-700"}`}
                      >
                        {agreed && (
                          <svg
                            width="10"
                            height="10"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="white"
                            strokeWidth="3.5"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        )}
                      </div>
                      <span className="text-[13px] text-slate-500 leading-relaxed">
                        I agree to the{" "}
                        <a href="#" className="text-indigo-400 hover:underline">
                          Terms of Service
                        </a>{" "}
                        and{" "}
                        <a href="#" className="text-indigo-400 hover:underline">
                          Privacy Policy
                        </a>
                      </span>
                    </label>
                    {errors.agreed && (
                      <span className="text-xs text-red-400 mt-1 block ml-6">
                        {errors.agreed}
                      </span>
                    )}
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
                      <span className="text-sm text-red-400">
                        {serverError}
                      </span>
                    </div>
                  )}

                  {/* Submit button */}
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
                        Creating account…
                      </>
                    ) : (
                      "Create account"
                    )}
                  </button>
                </div>

                {/* Divider */}
                <div className="my-5 flex items-center gap-3">
                  <div className="flex-1 h-px bg-slate-700/60" />
                  <span className="text-xs text-slate-500">
                    or continue with
                  </span>
                  <div className="flex-1 h-px bg-slate-700/60" />
                </div>

                {/* OAuth buttons */}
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
              </>
            )}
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
