
import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
    signUpFailed,
    signUpSuccess,
    creatingUser
} from '../Slices/UserSlice';

import {
    BriefcaseBusiness,
    UserRound,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    LogIn
} from 'lucide-react';

function SignUp() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { errorMsg, isLoading } = useSelector(
        (state) => state.user
    );

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    // User Sign Method
    const handleSignUp = () => {
        if (!username && !password && !email) {
            return alert("Please enter in a value");
        }

        axios.post(
            "https://job-tracker-backend-ashy.vercel.app/user/new",
            {
                username: username,
                password: password,
                email: email
            }
        ).then((res) => {
            dispatch(creatingUser());

            if (res.data) {
                dispatch(signUpSuccess());
                navigate("/");
            }
        }).catch(() => {
            dispatch(signUpFailed());
        });
    };

    const inputStyle = `
        w-full rounded-xl border border-slate-300
        bg-slate-50 py-3.5 pl-12 pr-4
        text-slate-800 placeholder:text-slate-400
        outline-none focus:border-violet-500
        focus:ring-4 focus:ring-violet-100
        transition-all duration-300
    `;

    const iconStyle = `
        absolute left-4 top-1/2
        -translate-y-1/2 text-slate-400
    `;

    return (
        <div className="container">
            <div className="w-full max-w-lg mx-auto bg-white
                        rounded-3xl border border-slate-100
                        shadow-xl shadow-indigo-100
                        p-6 sm:p-10 mt-40">

                {/* Logo */}
                <div className="flex items-center justify-center
                            gap-3 mb-8">

                    <BriefcaseBusiness
                        size={42}
                        strokeWidth={2.5}
                        className="text-violet-700"
                    />

                    <h1 className="text-3xl font-extrabold
                               tracking-tight text-slate-900">

                        Job<span className="text-violet-700">
                            Tracker
                        </span>

                    </h1>
                </div>

                {/* Heading */}
                <div className="text-center mb-8">

                    <h2 className="text-3xl font-bold text-slate-900">
                        Create an Account
                    </h2>

                    <p className="text-sm text-slate-500 mt-2">
                        Start organizing your job search today.
                    </p>

                </div>

                {/* Sign Up Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Username */}
                    <div className="relative">

                        <UserRound
                            size={20}
                            className={iconStyle}
                        />

                        <input
                            type="text"
                            maxLength={20}
                            placeholder="Username"
                            aria-label="Username"
                            autoComplete="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className={inputStyle}
                            required
                        />

                    </div>

                    {/* Email Address */}
                    <div className="relative">

                        <Mail
                            size={20}
                            className={iconStyle}
                        />

                        <input
                            type="email"
                            placeholder="Email Address"
                            aria-label="Email address"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={inputStyle}
                            required
                        />

                    </div>

                    {/* Password */}
                    <div className="relative">

                        <LockKeyhole
                            size={20}
                            className={iconStyle}
                        />

                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            aria-label="Password"
                            autoComplete="new-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={`${inputStyle} pr-12`}
                            required
                        />

                        <button
                            type="button"
                            aria-label={showPassword
                                ? "Hide password"
                                : "Show password"}
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2
                                   -translate-y-1/2 text-slate-400
                                   hover:text-violet-700 transition"
                        >
                            {showPassword
                                ? <EyeOff size={20} />
                                : <Eye size={20} />
                            }
                        </button>

                    </div>

                    {/* Error Message */}
                    {errorMsg && (
                        <div role="alert"
                            className="bg-red-50 border border-red-200
                                    text-red-600 text-sm
                                    rounded-xl p-3">
                            {errorMsg}
                        </div>
                    )}

                    {/* Sign Up Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        onClick={(e) => {
                            if (!e.currentTarget.form.reportValidity()) {
                                e.preventDefault();
                                return;
                            }
                            handleSignUp();
                        }}
                        className="w-full flex items-center justify-center
                               gap-3 rounded-xl py-3.5
                               bg-gradient-to-r from-violet-600
                               to-indigo-800 text-white
                               font-semibold text-lg
                               shadow-lg shadow-violet-200
                               hover:from-violet-700
                               hover:to-indigo-900
                               active:scale-[0.98]
                               disabled:opacity-60
                               disabled:cursor-not-allowed
                               transition-all duration-300"
                    >

                        {isLoading ? (
                            <>
                                <div className="w-5 h-5 border-2
                                            border-white/40
                                            border-t-white
                                            rounded-full animate-spin">
                                </div>

                                Creating Account...
                            </>
                        ) : (
                            <>
                                Create Account
                                <ArrowRight size={20} />
                            </>
                        )}

                    </button>

                </form>

                {/* Divider */}
                <div className="flex items-center gap-4 my-7">

                    <div className="flex-1 h-px bg-slate-200"></div>

                    <span className="text-sm text-slate-400">
                        or
                    </span>

                    <div className="flex-1 h-px bg-slate-200"></div>

                </div>

                {/* Login */}
                <p className="text-center text-sm text-slate-500 mb-4">
                    Already have an account?
                </p>

                <Link
                    to="/"
                    className="w-full flex items-center justify-center
                           gap-3 rounded-xl border border-violet-600
                           py-3.5 text-violet-700 font-semibold
                           hover:bg-violet-50
                           transition-all duration-300"
                >
                    <LogIn size={20} />
                    Sign In
                </Link>

            </div>
        </div>
    );
}

export default SignUp;
