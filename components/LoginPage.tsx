"use client";

import { useState } from "react";
import { User } from "@/app/page";
import { supabase } from "@/lib/supabase";
import { Lock, UserCheck2, Eye, EyeOff, } from "lucide-react";

import Image from "next/image";
import bcrypt from "bcryptjs";

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [user_name, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data: user, error: fetchErr } = await supabase
        .from("users")
        .select("*")
        .eq("user_name", user_name)
        .single();

      if (fetchErr || !user) {
        setError("Invalid username or password");
        return;
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        setError("Invalid username or password");
        return;
      }

      onLogin(user as User);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4">
      <div className="w-full max-w-sm sm:max-w-md">
        <div className="bg-white rounded-2xl shadow-xl px-5 py-6 sm:px-8 sm:py-8">
          
          {/* LOGO */}
          <div className="flex justify-center mb-4">
            <Image
              src="/legacylogo.png"
              alt="Legacy Innovations"
              width={160}
              height={90}
              className="sm:w-[200px]"
              priority
            />
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* USERNAME */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                User Name
              </label>
              <div className="relative">
                <UserCheck2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={user_name}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  placeholder="Enter username"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* PASSWORD */}
            {/* PASSWORD */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-12 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  placeholder="••••••••"
                  required
                  disabled={loading}
                />

                {/* Eye icon */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>


            {/* ERROR */}
            {error && (
              <div className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700 border border-red-200">
                {error}
              </div>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-indigo-600 py-3 text-white font-medium hover:bg-indigo-700 transition disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* FOOTER */}
          <div className="mt-6 flex flex-col items-center gap-2 text-xs text-gray-500 sm:flex-row sm:justify-center">
            <span>Developed By</span>
            <Image
              src="/simpleHunt.png"
              alt="Simple Hunt Logo"
              width={120}
              height={40}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
