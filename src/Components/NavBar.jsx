import { faHome, faUserAlt, faUserCircle } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { React, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    BriefcaseBusiness,
    LayoutDashboard,
    X,
    UserRound,
    Target,
    Settings
} from 'lucide-react';

function NavBar() {


    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className=''>
            {/* Sidebar */}
            <aside
                className={`
                    fixed top-0 left-0 bottom-0 z-50
                    w-64 flex flex-col
                    bg-gradient-to-b from-[#171235] to-[#29205c]
                    text-white transition-transform duration-300
                    ${sidebarOpen
                        ? "translate-x-0"
                        : "-translate-x-full"}
                    lg:translate-x-0
                `}
            >

                {/* Logo */}
                <div className="flex items-center gap-3 px-6 py-8">

                    <BriefcaseBusiness
                        size={36}
                        className="text-violet-400"
                        strokeWidth={2.5}
                    />

                    <h1 className="text-2xl font-bold tracking-tight">
                        JobTracker
                    </h1>

                    <button
                        onClick={() => setSidebarOpen(false)}
                        aria-label="Close sidebar"
                        className="lg:hidden ml-auto"
                    >
                        <X size={20} />
                    </button>

                </div>

                {/* Navigation */}
                <nav className="px-4 space-y-2 w-full">

                    <Link
                        to="/dashboard"
                        onClick={() => setSidebarOpen(false)}
                        className="flex items-center gap-2 px-5 py-4
                                   rounded-xl bg-gradient-to-r
                                   from-violet-700 to-violet-500
                                   font-semibold shadow-lg"
                    >

                        <LayoutDashboard size={21} />
                        Dashboard
                    </Link>

                    <Link
                        to="/profile"
                        onClick={() => setSidebarOpen(false)}
                        className="flex items-center gap-2 px-5 py-4
                                   rounded-xl text-slate-200
                                   hover:bg-white/10 transition"
                    >
                        <UserRound size={21} />
                        Profile
                    </Link>

                    <Link
                        to="/settings"
                        onClick={() => setSidebarOpen(false)}
                        className="flex items-center gap-2 px-5   py-4
                                   rounded-xl text-slate-200
                                   hover:bg-white/10 transition"
                    >
                        <Settings size={21} />
                        Settings
                    </Link>

                </nav>

                {/* Sidebar Bottom */}
                <div className="mt-auto p-5">

                    <div className="rounded-2xl border border-white/10
                                    bg-white/5 p-4">

                        <div className="flex items-start gap-3">

                            <div className="rounded-xl bg-violet-600/40 p-2">
                                <Target size={25} className="text-violet-300" />
                            </div>

                            <p className="text-sm leading-relaxed text-slate-200">
                                Stay consistent, keep applying,
                                and stay focused!
                            </p>

                        </div>

                    </div>

                    <p className="text-xs text-slate-400 text-center mt-6">
                        Developed by Above LogiX
                    </p>

                </div>

            </aside>


        </div>
    )
}

export default NavBar