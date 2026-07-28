import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import bg from "../../assets/bg.png"

export default function SignIn() {
  const { loginDemo, login, signup, isLoading } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<"signin" | "signup">("signin")

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    try {
      if (mode === "signup") {
        if (password !== confirmPassword) {
          setError("Passwords do not match.")
          return
        }
        await signup(name, email, password)
      } else {
        await login(email, password)
      }
      navigate("/dashboard")
    } catch (err) {
      setError("Authentication failed. Please try again.")
    }
  }

  const handleDemoLogin = async () => {
    await loginDemo()
    navigate("/dashboard")
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      {/* Background */}
      <img src={bg} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[#1A1714]/80" />

      {/* Card */}
      <div className="relative z-10 w-full max-w-md animate-fade-up">
        <div className="rounded-xl border border-[#2C2620] bg-[#1A1714] p-8 shadow-2xl">
          <div className="flex rounded-lg bg-[#14110F] p-1 mb-6 border border-[#2C2620]">
            <button
              onClick={() => { setMode("signin"); setError(""); }}
              className={`flex-1 rounded-md py-2 text-sm font-semibold transition ${
                mode === "signin" ? "bg-[#2C2620] text-[#F4EFE7]" : "text-[#A39A8C] hover:text-[#F4EFE7]"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setMode("signup"); setError(""); }}
              className={`flex-1 rounded-md py-2 text-sm font-semibold transition ${
                mode === "signup" ? "bg-[#2C2620] text-[#F4EFE7]" : "text-[#A39A8C] hover:text-[#F4EFE7]"
              }`}
            >
              Sign Up
            </button>
          </div>

          <h1 className="mb-2 text-center text-2xl font-bold text-[#F4EFE7]">
            {mode === "signin" ? "Welcome Back" : "Create an Account"}
          </h1>
          <p className="mb-6 text-center text-sm text-[#A39A8C]">
            {mode === "signin" ? "Enter your credentials to access Chisel." : "Join Chisel to manage your construction projects."}
          </p>

          {error && (
            <div className="mb-4 rounded-lg bg-[#B55442]/10 p-3 text-sm text-[#B55442] border border-[#B55442]/20">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label htmlFor="name" className="block mb-1 text-sm font-medium text-[#A39A8C]">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-lg border border-[#2C2620] bg-[#14110F] px-4 py-2.5 text-[#F4EFE7] placeholder-[#5C5347] focus:outline-none focus:ring-2 focus:ring-[#C2884A] transition"
                  placeholder="e.g. John Doe"
                />
              </div>
            )}
            <div>
              <label htmlFor="email" className="block mb-1 text-sm font-medium text-[#A39A8C]">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-[#2C2620] bg-[#14110F] px-4 py-2.5 text-[#F4EFE7] placeholder-[#5C5347] focus:outline-none focus:ring-2 focus:ring-[#C2884A] transition"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block mb-1 text-sm font-medium text-[#A39A8C]">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-lg border border-[#2C2620] bg-[#14110F] px-4 py-2.5 text-[#F4EFE7] placeholder-[#5C5347] focus:outline-none focus:ring-2 focus:ring-[#C2884A] transition"
                placeholder="••••••••"
              />
            </div>
            {mode === "signup" && (
              <div>
                <label htmlFor="confirmPassword" className="block mb-1 text-sm font-medium text-[#A39A8C]">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full rounded-lg border border-[#2C2620] bg-[#14110F] px-4 py-2.5 text-[#F4EFE7] placeholder-[#5C5347] focus:outline-none focus:ring-2 focus:ring-[#C2884A] transition"
                  placeholder="••••••••"
                />
              </div>
            )}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-[#C2884A] py-3 text-center text-sm font-semibold text-[#2A1B0C] transition hover:bg-[#D09555] disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {isLoading ? "Please wait…" : mode === "signin" ? "Sign In" : "Create Account"}
            </button>
          </form>

          {/* Separator */}
          <div className="my-6 flex items-center gap-4 text-[#5C5347]">
            <hr className="flex-1 border-t border-[#2C2620]" />
            <span className="text-xs uppercase tracking-wider">OR</span>
            <hr className="flex-1 border-t border-[#2C2620]" />
          </div>

          {/* Demo Login */}
          <button
            onClick={handleDemoLogin}
            disabled={isLoading}
            className="w-full rounded-lg border border-[#3A332B] py-3 text-center text-sm font-semibold text-[#A39A8C] transition hover:bg-[#2C2620] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Loading…" : "Continue with Demo Account"}
          </button>
        </div>
      </div>
    </section>
  )
}