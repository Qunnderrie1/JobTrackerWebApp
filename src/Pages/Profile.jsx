
import axios from 'axios';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logoutUser } from '../Slices/UserSlice';

import {
    UserRound,
    Mail,
    LockKeyhole,
    LogOut,
    Trash2,
    ArrowLeft,
    ShieldCheck
} from 'lucide-react';

function Profile() {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [nonUserName, setNonUserName] = useState("Guest");

    // Your existing logout function
    const handleLogout = () => {
        axios.post(
            `https://job-tracker-backend-ashy.vercel.app/user/logout`,
            { withCredentials: true }
        )
            .then(() => console.log("User has logout"))
            .catch(() => console.log("error login user out"));

        dispatch(logoutUser());
        navigate('/');
    };

    // Your existing delete account function
    const handleDeleteAccount = () => {
        axios.delete(
            `https://job-tracker-backend-ashy.vercel.app/user/delete`,
            { withCredentials: true }
        )
            .then((res) => console.log(res.data))
            .catch((err) => console.log(err.message));

        navigate('/');
    };

    const { user } = useSelector(state => state.user);

    const username = user?.username || nonUserName;

    const inputStyle = `
        w-full rounded-xl border border-slate-200
        bg-slate-50 px-4 py-3 text-sm text-slate-600
        disabled:cursor-not-allowed
    `;

    return (

        <div className="min-h-screen bg-[#f7f7fc]
                        flex items-center justify-center
                        px-4 py-10">

            <div className="w-full max-w-3xl">

                {/* Back to Dashboard */}
                <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2
                               text-sm font-semibold text-violet-700
                               hover:text-violet-900 mb-6 transition"
                >
                    <ArrowLeft size={18} />
                    Back to Dashboard
                </Link>

                {/* Profile Card */}
                <div className="bg-white rounded-3xl
                                border border-violet-100
                                shadow-xl shadow-violet-100/50
                                p-6 sm:p-10">

                    {/* Profile Header */}
                    <div className="flex flex-col items-center
                                    text-center mb-10">

                        <div className="w-24 h-24 rounded-full
                                        bg-gradient-to-br
                                        from-violet-500 to-indigo-800
                                        flex items-center justify-center
                                        text-white text-4xl font-bold
                                        ring-4 ring-violet-100
                                        shadow-lg">

                            {username.charAt(0).toUpperCase()}

                        </div>

                        <h1 className="text-3xl font-bold
                                       text-slate-900 mt-6">

                            Profile Settings

                        </h1>

                        <p className="text-slate-500 text-sm mt-2">

                            View and manage your account information.

                        </p>

                    </div>

                    {/* Account Information */}
                    <div className="space-y-6">

                        {/* Username */}
                        <div className="grid grid-cols-1
                                        sm:grid-cols-[180px_1fr]
                                        items-center gap-3">

                            <label
                                htmlFor="username"
                                className="flex items-center gap-3
                                           font-semibold text-sm
                                           text-slate-700"
                            >

                                <UserRound
                                    size={20}
                                    className="text-violet-600"
                                />

                                Username

                            </label>

                            <input
                                id="username"
                                type="text"
                                disabled
                                value={user?.username || ""}
                                placeholder="Username"
                                className={inputStyle}
                            />

                        </div>

                        {/* Email Address */}
                        <div className="grid grid-cols-1
                                        sm:grid-cols-[180px_1fr]
                                        items-center gap-3">

                            <label
                                htmlFor="email"
                                className="flex items-center gap-3
                                           font-semibold text-sm
                                           text-slate-700"
                            >

                                <Mail
                                    size={20}
                                    className="text-violet-600"
                                />

                                Email Address

                            </label>

                            <input
                                id="email"
                                type="email"
                                disabled
                                value={user?.email || ""}
                                placeholder="Email Address"
                                className={inputStyle}
                            />

                        </div>

                        {/* Password */}
                        <div className="grid grid-cols-1
                                        sm:grid-cols-[180px_1fr]
                                        items-center gap-3">

                            <label
                                htmlFor="password"
                                className="flex items-center gap-3
                                           font-semibold text-sm
                                           text-slate-700"
                            >

                                <LockKeyhole
                                    size={20}
                                    className="text-violet-600"
                                />

                                Password

                            </label>

                            <input
                                id="password"
                                type="password"
                                disabled
                                placeholder="••••••••••"
                                className={inputStyle}
                            />

                        </div>

                    </div>

                    {/* Security Information */}
                    <div className="flex items-center gap-3
                                    bg-violet-50 rounded-xl
                                    border border-violet-100
                                    p-4 mt-8">

                        <ShieldCheck
                            size={22}
                            className="text-violet-600 shrink-0"
                        />

                        <p className="text-sm text-slate-600">

                            Your password is not displayed
                            for security purposes.

                        </p>

                    </div>

                    {/* Divider */}
                    <div className="border-t border-slate-200 my-8" />

                    {/* Account Actions */}
                    <div className="flex flex-col sm:flex-row
                                    items-center justify-center gap-4">

                        {/* Logout */}
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="w-full sm:w-auto
                                       flex items-center justify-center
                                       gap-2 rounded-xl
                                       bg-gradient-to-r
                                       from-violet-600 to-indigo-800
                                       px-8 py-3 text-white
                                       font-semibold text-sm
                                       shadow-md shadow-violet-200
                                       hover:from-violet-700
                                       hover:to-indigo-900
                                       transition-all duration-300"
                        >

                            <LogOut size={19} />

                            Logout

                        </button>

                        {/* Delete Account */}
                        <button
                            type="button"
                            onClick={() => {
                                if (window.confirm(
                                    "Are you sure you want to delete your account? This action cannot be undone."
                                )) {
                                    handleDeleteAccount();
                                }
                            }}
                            className="w-full sm:w-auto
                                       flex items-center justify-center
                                       gap-2 rounded-xl
                                       border border-red-500
                                       px-8 py-3 text-red-600
                                       font-semibold text-sm
                                       hover:bg-red-50
                                       transition-all duration-300"
                        >

                            <Trash2 size={19} />

                            Delete Account

                        </button>

                    </div>

                </div>

                {/* Footer */}
                <p className="text-center text-xs
                              text-slate-400 mt-8">

                    © {new Date().getFullYear()} JobTracker.
                    Developed by Above LogiX.

                </p>

            </div>

        </div>
    );
}

export default Profile;
