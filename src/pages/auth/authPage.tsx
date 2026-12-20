
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { toast } from "react-hot-toast";

import { authService } from "../../apiCalls/authServiceApi";
import { useAuth } from "../../context/authContext";
import GoogleLoginButton from "../../components/auth/GoogleLoginButton";
import { useTheme } from "../../ThemeContext";

type AuthMode = "login" | "signup";
type AuthPageLocationState = {
  from?: {
    pathname?: string;
  };
};

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const { setUser } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as AuthPageLocationState | null)?.from?.pathname ?? "/";

  const isSignup = mode === "signup";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleResendOtp = async () => {
    setError("");
    setLoading(true);

    try {
      const response = await authService.reSendOtp({
        email: form.email,
        name: form.name,
      });
      setOtp("");
      toast.success(response.message || "A new verification code was sent.");
    } catch (error: unknown) {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message
        : undefined;
      setError(message || "Could not resend the verification code");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (otpStep) {
      if (!/^\d{6}$/.test(otp)) {
        setError("Enter the 6-digit verification code");
        return;
      }

      try {
        setLoading(true);
        const response = await authService.verifyOtp({
          email: form.email,
          otp,
        });

        if (response.user) {
          setUser(response.user);
        } else {
          const registration = await authService.register({
            ...form,
            otp,
          });
          setUser(registration.user);
          toast.success(registration.message || "Account created successfully!");
          navigate(redirectTo, { replace: true });
          return;
        }

        toast.success(response.message || "Email verified successfully!");
        navigate(redirectTo, { replace: true });
      } catch (error: unknown) {
        const message = axios.isAxiosError<{ message?: string }>(error)
          ? error.response?.data?.message
          : undefined;
        setError(message || "Invalid or expired verification code");
      } finally {
        setLoading(false);
      }
      return;
    }

    if (isSignup && form.password.length < 8) {
      setError("Password must contain at least 8 characters");
      return;
    }

    try {
      setLoading(true);

      const response = isSignup
        ? await authService.register(form)
        : await authService.login({
            email: form.email,
            password: form.password,
          });
      
      if (
        isSignup &&
        (response.requireOtp ||
          response.otpSent ||
          response.step === "OTP")
      ) {
        setOtpStep(true);
        setOtp("");
        toast.success(response.message || "Verification code sent to your email.");
        return;
      }

      if(!isSignup && !response.otpSend)
        setUser(response.user);
      
      toast.success(response.message || "Welcome!");
      navigate(redirectTo, { replace: true });
    } catch (error: unknown) {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message
        : undefined;
      setError(message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-[100svh] flex items-start sm:items-center justify-center px-3 py-4 transition-colors sm:p-6 ${
      isDark ? "bg-neutral-950" : "bg-[#f8f7f4]"
    }`}>

      <div className={`grid w-full max-w-6xl grid-cols-1 overflow-hidden rounded-2xl shadow-xl transition-colors sm:rounded-3xl md:min-h-[650px] md:grid-cols-2 ${
        isDark ? "bg-neutral-900 shadow-black/40" : "bg-white"
      }`}>

        {/* LEFT ARTWORK SECTION */}

        <div className="hidden md:block relative min-h-full bg-[#29251f]">

          <img
            src="/images/auth-artwork.jpg"
            alt="Sachin Artwork pencil portrait"
            className="absolute inset-0 w-full h-full object-cover opacity-75"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />

          <div className="relative z-10 h-full flex flex-col justify-between p-10 text-white">

            <div>
              <h2 className="text-3xl font-serif tracking-wide">
                Sachin Artwork
              </h2>
              <p className="text-sm text-white/70 mt-2">
                Art is the expression of imagination.
              </p>
            </div>

            <div>
              <p className="text-4xl font-serif leading-tight">
                Every stroke tells
                <br />
                a beautiful story.
              </p>

              <p className="text-white/70 mt-4 max-w-sm">
                Discover original artworks, portraits and
                creative expressions.
              </p>
            </div>

            <p className="text-xs text-white/60">
              © Sachin Artwork. All rights reserved.
            </p>

          </div>
        </div>

        {/* RIGHT FORM SECTION */}

        <div className="min-w-0 flex flex-col justify-center px-4 py-6 sm:px-12 sm:py-10 lg:px-16">

          <button
            onClick={() => navigate("/")}
            className={`mb-6 flex w-fit items-center gap-2 text-sm transition-colors sm:mb-10 ${
              isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-black"
            }`}
          >
            <ArrowLeft size={17} />
            Back to Home
          </button>

          <div className="max-w-md w-full mx-auto">

            <div className="mb-6 sm:mb-8">

              <p className="text-[11px] sm:text-sm uppercase tracking-[2px] sm:tracking-[3px] text-[#a17b55] mb-3">
                Welcome to Sachin Artwork
              </p>

              <h1 className={`font-serif text-3xl sm:text-4xl ${isDark ? "text-white" : "text-gray-900"}`}>
                {isSignup ? "Create Account" : "Welcome Back"}
              </h1>

              <p className={`mt-3 text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                {isSignup
                  ? "Create an account to explore and enjoy our artwork."
                  : "Sign in to continue your artistic journey."}
              </p>

            </div>

            <div
              role="tablist"
              aria-label="Choose sign in or sign up"
              className={`mb-5 grid grid-cols-2 rounded-xl p-1 sm:mb-6 ${
                isDark ? "bg-neutral-800" : "bg-gray-100"
              }`}
            >
              {(["login", "signup"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={mode === tab}
                  onClick={() => {
                    setMode(tab);
                    setError("");
                    setOtpStep(false);
                    setOtp("");
                    setForm((currentForm) => ({
                      ...currentForm,
                      name: "",
                      password: "",
                    }));
                  }}
                  className={`rounded-lg px-4 py-2.5 text-sm font-bold transition ${
                    mode === tab
                      ? isDark
                        ? "bg-neutral-700 text-white shadow-sm"
                        : "bg-white text-[#29251f] shadow-sm"
                      : isDark
                        ? "text-gray-400 hover:text-white"
                        : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {tab === "login" ? "Sign In" : "Sign Up"}
                </button>
              ))}
            </div>

            {/* GOOGLE AUTH */}

            {otpStep ? (
              <div className={`rounded-2xl border p-4 sm:p-6 ${
                isDark ? "border-gray-700 bg-neutral-900" : "border-gray-200 bg-white"
              }`}>
                <div className="text-center">
                  <p className="text-[11px] sm:text-xs uppercase tracking-[2px] sm:tracking-[3px] text-[#a17b55]">
                    OTP Verification
                  </p>
                  <h2 className={`mt-2 text-xl font-serif ${isDark ? "text-white" : "text-gray-900"}`}>
                    Verify your email
                  </h2>
                  <p className={`mt-2 text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                    Enter the 6-digit code sent to
                    <br />
                    <span className={`break-all font-medium ${isDark ? "text-gray-200" : "text-gray-700"}`}>{form.email}</span>
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    value={otp}
                    onChange={(event) =>
                      setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    maxLength={6}
                    placeholder="000000"
                    aria-label="6-digit verification code"
                    autoFocus
                    className={`w-full rounded-xl border px-3 py-3 text-center text-xl font-semibold tracking-[0.4em] outline-none focus:border-[#a17b55] sm:px-4 sm:py-4 sm:text-2xl sm:tracking-[0.7em] ${
                      isDark
                        ? "border-gray-700 bg-neutral-800 text-white placeholder:text-gray-500"
                        : "border-gray-200 text-black"
                    }`}
                  />

                  {error && (
                    <p className={`rounded-lg p-3 text-sm ${
                      isDark ? "bg-red-950/50 text-red-300" : "bg-red-50 text-red-600"
                    }`}>
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full rounded-xl py-3.5 font-medium text-white transition disabled:opacity-60 ${
                      isDark ? "bg-orange-700 hover:bg-orange-600" : "bg-[#29251f] hover:bg-[#a17b55]"
                    }`}
                  >
                    {loading ? "Verifying..." : "Verify & Create Account"}
                  </button>

                  <div className="flex items-center justify-between text-sm">
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => {
                        setOtpStep(false);
                        setOtp("");
                        setError("");
                      }}
                      className={isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-800"}
                    >
                      Change Details
                    </button>
                    <button
                      type="button"
                      disabled={loading}
                      onClick={handleResendOtp}
                      className="text-[#a17b55] font-medium hover:underline disabled:opacity-60"
                    >
                      Resend Code
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <>
                <GoogleLoginButton onError={setError} />

            <div className="flex items-center gap-4 my-7">
              <div className={`h-px flex-1 ${isDark ? "bg-gray-700" : "bg-gray-200"}`} />
              <span className={`text-xs uppercase ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                Or continue with email
              </span>
              <div className={`h-px flex-1 ${isDark ? "bg-gray-700" : "bg-gray-200"}`} />
            </div>

            {/* FORM */}

            <form onSubmit={handleSubmit} className="space-y-5">

              {isSignup && (
                <div>
                  <label className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    autoComplete="name"
                    className={`mt-2 w-full rounded-xl border px-4 py-3 outline-none transition focus:border-[#a17b55] ${
                      isDark
                        ? "border-gray-700 bg-neutral-800 text-white placeholder:text-gray-500"
                        : "border-gray-200 text-black"
                    }`}
                  />
                </div>
              )}

              <div>
                <label className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  autoComplete="email"
                  className={`mt-2 w-full rounded-xl border px-4 py-3 outline-none transition focus:border-[#a17b55] ${
                    isDark
                      ? "border-gray-700 bg-neutral-800 text-white placeholder:text-gray-500"
                      : "border-gray-200 text-black"
                  }`}
                />
              </div>

              <div>
                <label className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                  Password
                </label>

                <div className="relative mt-2">

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    minLength={8}
                    autoComplete={
                      isSignup ? "new-password" : "current-password"
                    }
                    className={`w-full rounded-xl border px-4 py-3 pr-12 outline-none transition focus:border-[#a17b55] ${
                      isDark
                        ? "border-gray-700 bg-neutral-800 text-white placeholder:text-gray-500"
                        : "border-gray-200 text-black"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute right-4 top-1/2 -translate-y-1/2 ${
                      isDark ? "text-gray-400 hover:text-white" : "text-gray-400"
                    }`}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>

                </div>
              </div>

              {!isSignup && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => toast("Password recovery will be available soon.")}
                    className="text-sm text-[#a17b55] hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              {error && (
                <p className={`rounded-lg p-3 text-sm ${
                  isDark ? "bg-red-950/50 text-red-300" : "bg-red-50 text-red-600"
                }`}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`w-full rounded-xl py-3.5 font-medium text-white transition disabled:opacity-60 ${
                  isDark ? "bg-orange-700 hover:bg-orange-600" : "bg-[#29251f] hover:bg-[#a17b55]"
                }`}
              >
                {loading
                  ? "Please wait..."
                  : isSignup
                    ? "Create Account"
                    : "Sign In"}
              </button>

            </form>
              </>
            )}

            <p className={`mt-8 text-center text-xs leading-relaxed ${
              isDark ? "text-gray-500" : "text-gray-400"
            }`}>
              By continuing, you agree to our Terms & Conditions
              and Privacy Policy.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}
