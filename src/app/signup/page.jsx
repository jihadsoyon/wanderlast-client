"use client";

import Link from "next/link";
import { useState } from "react";
import { BiImage } from "react-icons/bi";
import { FaEnvelope, FaEye, FaEyeSlash, FaGoogle, FaLock, FaUser } from "react-icons/fa";
import { authClient } from "../lib/auth-client";
import { redirect } from "next/navigation";

const fieldBase =
    "group flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 transition focus-within:border-[#15A1BF] focus-within:bg-white focus-within:ring-4 focus-within:ring-cyan-100";

const inputBase =
    "w-full bg-transparent text-gray-800 placeholder:text-gray-400 outline-none";

const Field = ({ label, icon, type = "text", placeholder, name, toggle, visible, onToggle }) => (
    <label className="block">
        <span className="mb-2 block text-sm font-semibold text-gray-700">{label}</span>
        <div className={fieldBase}>
            <span className="text-gray-400 transition group-focus-within:text-[#15A1BF]">{icon}</span>
            <input
                name={name}
                type={toggle ? (visible ? "text" : "password") : type}
                placeholder={placeholder}
                className={inputBase}
            />
            {toggle && (
                <button
                    type="button"
                    onClick={onToggle}
                    aria-label={visible ? "Hide password" : "Show password"}
                    className="text-gray-400 transition hover:text-[#15A1BF]"
                >
                    {visible ? <FaEyeSlash /> : <FaEye />}
                </button>
            )}
        </div>
    </label>
);

export default function SignUpPage() {
    const [showPass, setShowPass] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const user = Object.fromEntries(formData.entries())
        const { data, error } = await authClient.signUp.email({
            name: user.name, // required, The name of the user.
            email: user.email, // required, The email address of the user.
            password: user.password, // required, The password of the user. It should be at least 8 characters long and max 128 by default.
            image: user.image, // An optional profile image of the user.
        });
        console.log(data, error);
        if (data) {
            redirect('/')
        }
    };
    const handleGoogleSignIn = async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        });

    }

    return (
        <main className="relative min-h-[calc(100vh-200px)] overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-sky-50 px-4 py-16">
            {/* Background glow */}
            <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-cyan-300/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl" />

            <div className="relative mx-auto max-w-md">
                {/* Heading */}
                <div className="mb-8 text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#15A1BF]">Join us</p>
                    <h1 className="mt-2 text-5xl font-black tracking-tight text-gray-900">Create Account</h1>
                    <p className="mt-3 text-gray-500">Start your adventure with Wanderlust</p>
                </div>

                {/* Card */}
                <div className="rounded-3xl border border-white/60 bg-white/80 p-8 shadow-[0_30px_60px_-20px_rgba(21,161,191,0.35)] backdrop-blur-xl md:p-10">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <Field
                            label="Full Name"
                            name="name"
                            placeholder="Enter your name"
                            icon={<FaUser />}
                        />
                        <Field
                            label="Email Address"
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            icon={<FaEnvelope />}
                        />
                        <Field
                            label="Image URL"
                            name="image"
                            type="url"
                            placeholder="Enter your image url"
                            icon={<BiImage />}
                        />
                        <Field
                            label="Password"
                            name="password"
                            placeholder="Create a password"
                            icon={<FaLock />}
                            toggle
                            visible={showPass}
                            onToggle={() => setShowPass((v) => !v)}
                        />
                        <Field
                            label="Confirm Password"
                            name="confirmPassword"
                            placeholder="Confirm your password"
                            icon={<FaLock />}
                            toggle
                            visible={showConfirm}
                            onToggle={() => setShowConfirm((v) => !v)}
                        />

                        <button
                            type="submit"
                            className="group mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#15A1BF] to-[#0B6E85] py-4 font-bold text-white shadow-lg shadow-cyan-300/50 transition hover:-translate-y-0.5 hover:shadow-cyan-400/70 active:scale-[0.98]"
                        >
                            Create Account
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="my-6 flex items-center gap-4">
                        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gray-200" />
                        <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                            Or sign up with
                        </span>
                        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gray-200" />
                    </div>

                    <button
                        type="button"
                        onClick={handleGoogleSignIn}
                        className="group flex w-full items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white py-3.5 font-semibold text-gray-700 shadow-sm transition hover:-translate-y-0.5 hover:border-[#15A1BF] hover:shadow-lg hover:shadow-cyan-100"
                    >
                        <FaGoogle className="text-red-500 transition group-hover:scale-110" />
                        Sign Up With Google
                    </button>

                    <p className="mt-6 text-center text-sm text-gray-500">
                        Already have an account?{" "}
                        <Link href="/login" className="font-bold text-[#15A1BF] underline-offset-4 hover:underline">
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </main>
    );
}