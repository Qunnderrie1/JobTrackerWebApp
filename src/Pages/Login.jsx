import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { loginFailed, loginUser, logoutUser, gettingCredentials } from '../Slices/UserSlice.js'
import {
    BriefcaseBusiness,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    UserRoundPlus,
} from "lucide-react";


const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault();

        // Connect your authentication API here.
    };



    const handleLogin = () => {

        console.log("Loggin user....")

        if (!email && !password) {
            return alert("Please enter in a value")
        }
        axios.post("https://job-tracker-backend-ashy.vercel.app/user/login", {
            email: email,
            password: password
        }, { withCredentials: true }).then((res) => {
            // Loading user credentials
            dispatch(gettingCredentials())
            if (res.data) {
                // Login user in
                dispatch(loginUser(res.data))
                navigate('/dashboard')
                console.log(res.data)

            }


        }
            // If login failed
        ).catch(() => console.log(dispatch(loginFailed())))

    }

    return (
        <div className="container">
            <div className="w-full flex flex-col mt-40 justify-center max-w-lg mx-auto bg-white rounded-3xl
                    border border-slate-100 shadow-xl shadow-indigo-100
                    p-6 sm:p-10">

                {/* Logo */}
                <div className="flex items-center justify-center gap-3 mb-8">
                    <BriefcaseBusiness
                        size={42}
                        className="text-violet-700"
                        strokeWidth={2.5}
                    />

                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                        Job<span className="text-violet-700">Tracker</span>
                    </h1>
                </div>

                {/* Heading */}
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-slate-900">
                        Welcome Back!
                    </h2>

                    <p className="text-slate-500 mt-2 text-sm">
                        Sign in to your account to continue.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Email */}
                    <div className="relative">
                        <Mail
                            size={20}
                            className="absolute left-4 top-1/2 -translate-y-1/2
                       text-slate-400"
                        />

                        <input
                            type="email"
                            aria-label="Email address"
                            placeholder="Email Address"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full rounded-xl border border-slate-300
                       bg-slate-50 py-3.5 pl-12 pr-4 text-slate-800
                       placeholder:text-slate-400 outline-none
                       focus:border-violet-500 focus:ring-4
                       focus:ring-violet-100 transition"
                        />
                    </div>

                    {/* Password */}
                    <div className="relative">
                        <LockKeyhole
                            size={20}
                            className="absolute left-4 top-1/2 -translate-y-1/2
                       text-slate-400"
                        />

                        <input
                            type={showPassword ? "text" : "password"}
                            aria-label="Password"
                            placeholder="Password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full rounded-xl border border-slate-300
                       bg-slate-50 py-3.5 pl-12 pr-12 text-slate-800
                       placeholder:text-slate-400 outline-none
                       focus:border-violet-500 focus:ring-4
                       focus:ring-violet-100 transition"
                        />

                        <button
                            type="button"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2
                       text-slate-400 hover:text-violet-700 transition"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>

                    {/* Remember Me & Forgot Password */}
                    <div className="flex flex-wrap items-center justify-between
                        gap-3 text-sm">

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="w-4 h-4 rounded accent-violet-700"
                            />

                            <span className="font-medium text-slate-600">
                                Remember me
                            </span>
                        </label>

                        <a
                            href="/forgot-password"
                            className="font-semibold text-violet-700 hover:underline"
                        >
                            Forgot your password?
                        </a>
                    </div>

                    {/* Login Button */}
                    <button
                        onClick={handleLogin}
                        type="submit"
                        className="w-full flex items-center justify-center gap-3
                     rounded-xl bg-gradient-to-r from-violet-600
                     to-indigo-800 py-3.5 text-white font-semibold
                     text-lg shadow-lg shadow-violet-200
                     hover:from-violet-700 hover:to-indigo-900
                     hover:shadow-xl active:scale-[0.98]
                     transition-all duration-300"
                    >
                        Login
                        <ArrowRight size={20} />
                    </button>

                </form>

                {/* Divider */}
                <div className="flex items-center gap-4 my-7">
                    <div className="flex-1 h-px bg-slate-200"></div>

                    <span className="text-sm text-slate-400">or</span>

                    <div className="flex-1 h-px bg-slate-200"></div>
                </div>

                {/* Create Account */}
                <a
                    href="/signup"
                    className="w-full flex items-center justify-center gap-3
                   rounded-xl border border-violet-600 py-3.5
                   text-violet-700 font-semibold
                   hover:bg-violet-50 transition-all duration-300"
                >
                    <UserRoundPlus size={20} />
                    Create an Account
                </a>

            </div>
        </div>
    );
};

export default Login;

