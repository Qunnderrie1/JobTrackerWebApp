
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { getCurrentJob } from '../Slices/JobSlice';
import { Link } from 'react-router-dom';

import {
    BriefcaseBusiness,
    LayoutDashboard,
    FileText,
    CalendarDays,
    Handshake,
    CircleX,
    Search,
    Plus,
    Building2,
    MapPin,
    ExternalLink,
    Pencil,
    Trash2,
    X,
    Menu,
    UserRound,
    Target,
    FileSearch,
    ChevronDown,
    Layers,
    Settings
} from 'lucide-react';

function Dashboard() {

    // Your existing state variables
    const [openNewJobModal, setOpenNewJobModal] = useState(false);
    const [nonUserName, setNonUserName] = useState("Guest");
    const [openUpdateJobModal, setOpenUpdateModal] = useState(false);
    const [jobs, setJobs] = useState([{}]);

    // Additional UI state
    const [searchTerm, setSearchTerm] = useState("");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const dispatch = useDispatch();

    const time = new Date().getHours();

    const { job } = useSelector((state) => state.currentJob);
    const { user } = useSelector((state) => state.user);

    // Job application state
    const [jobApp, setJobApp] = useState({
        jobTitle: "",
        companyName: "",
        location: "",
        link: "",
        dateApplied: "",
        status: ""
    });

    // Update job state
    const [updateJob, setUpdateJob] = useState({
        jobTitle: "",
        companyName: "",
        location: "",
        link: "",
        dateApplied: "",
        status: ""
    });

    // Get all jobs
    useEffect(() => {
        axios.get(
            'https://job-tracker-backend-ashy.vercel.app/jobs',
            { withCredentials: true }
        )
            .then((res) => setJobs(res.data))
            .catch((error) =>
                console.log('Failed to get user jobs ' + error.message)
            );

    }, [jobs]);


    // Create a new job
    const handleNewJob = () => {
        axios.post(
            'https://job-tracker-backend-ashy.vercel.app/jobs',
            {
                jobTitle: jobApp.jobTitle,
                companyName: jobApp.companyName,
                location: jobApp.location,
                link: jobApp.link,
                dateApplied: jobApp.dateApplied,
                status: jobApp.status,
            },
            { withCredentials: true }
        )
            .then((res) => setUpdateJob(res.data))
            .catch(() => console.error('Failed to create job.'));

        setJobApp({
            jobTitle: "",
            companyName: "",
            location: "",
            link: "",
            dateApplied: "",
            status: "",
        });

        setOpenNewJobModal(false);
    };


    // Save changes
    const handleSaveChanges = () => {

        axios.put(
            `https://job-tracker-backend-ashy.vercel.app/jobs/${job}`,
            {
                jobTitle: updateJob.jobTitle,
                companyName: updateJob.companyName,
                link: updateJob.link,
                location: updateJob.location,
                dateApplied: updateJob.dateApplied,
                status: updateJob.status,
            },
            { withCredentials: true }
        )
            .then(() => console.log("job has been updated"))
            .catch(() => console.log("falied to update job"));

        setOpenUpdateModal(false);
    };


    // Get selected job
    const handleUpdateJob = (id) => {

        setOpenUpdateModal(true);

        axios.get(
            `https://job-tracker-backend-ashy.vercel.app/jobs/${id}`,
            { withCredentials: true }
        )
            .then((res) => setUpdateJob(res.data[0]))
            .catch((err) => console.log(err));

        dispatch(getCurrentJob(id));
    };


    // Delete job
    const handleDeleteJob = (id) => {

        axios.delete(
            `https://job-tracker-backend-ashy.vercel.app/jobs/${id}`,
            { withCredentials: true }
        )
            .then(() => console.log("Job has been deleted"))
            .catch(() => console.log("failed to delete job"));
    };


    // Remove the initial empty placeholder object
    const validJobs = Array.isArray(jobs)
        ? jobs.filter((item) => item?._id)
        : [];

    const maxJobsReached = validJobs.length >= 20;

    // Search applications
    const filteredJobs = validJobs.filter((item) => {

        const search = searchTerm.toLowerCase();

        return (
            item.jobTitle?.toLowerCase().includes(search) ||
            item.companyName?.toLowerCase().includes(search) ||
            item.location?.toLowerCase().includes(search) ||
            item.status?.toLowerCase().includes(search)
        );
    });

    const username = user?.username || nonUserName;

    const greeting =
        time < 12
            ? "Good Morning"
            : time < 18
                ? "Good Afternoon"
                : "Good Evening";

    const currentDate = new Date().toLocaleDateString(
        'en-US',
        {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        }
    );

    // Statistics cards
    const stats = [
        {
            title: "Applied",
            number: validJobs.filter(
                item => item.status === "Applied"
            ).length,
            icon: FileText,
            background: "from-violet-50 to-indigo-100",
            iconColor: "text-violet-700",
            iconBg: "bg-violet-200",
            border: "border-violet-200 border-b-violet-600",
            wave: "bg-violet-200/60"
        },
        {
            title: "Interviewed",
            number: validJobs.filter(
                item => item.status === "Interviewed"
            ).length,
            icon: CalendarDays,
            background: "from-orange-50 to-orange-100",
            iconColor: "text-orange-600",
            iconBg: "bg-orange-200",
            border: "border-orange-200 border-b-orange-500",
            wave: "bg-orange-200/60"
        },
        {
            title: "Offer",
            number: validJobs.filter(
                item => item.status === "Offer"
            ).length,
            icon: Handshake,
            background: "from-green-50 to-green-100",
            iconColor: "text-green-600",
            iconBg: "bg-green-200",
            border: "border-green-200 border-b-green-500",
            wave: "bg-green-200/60"
        },
        {
            title: "Rejected",
            number: validJobs.filter(
                item => item.status === "Rejected"
            ).length,
            icon: CircleX,
            background: "from-red-50 to-red-100",
            iconColor: "text-red-600",
            iconBg: "bg-red-200",
            border: "border-red-200 border-b-red-500",
            wave: "bg-red-200/60"
        }
    ];

    const statusColors = {
        Applied: "bg-violet-100 text-violet-700",
        Interviewed: "bg-orange-100 text-orange-700",
        Offer: "bg-green-100 text-green-700",
        Rejected: "bg-red-100 text-red-700"
    };

    const inputStyle = `
        w-full rounded-xl border border-slate-200
        bg-slate-50 px-4 py-3 text-sm text-slate-800
        outline-none focus:border-violet-500
        focus:ring-4 focus:ring-violet-100
        transition-all duration-200
    `;

    const primaryButton = `
        inline-flex items-center justify-center gap-2
        rounded-xl bg-gradient-to-r from-violet-600
        to-indigo-800 px-5 py-3 text-white
        text-sm font-semibold shadow-md shadow-violet-200
        hover:from-violet-700 hover:to-indigo-900
        disabled:opacity-50 disabled:cursor-not-allowed
        transition-all duration-200
    `;

    // Reusable form for both modals
    const renderJobForm = (data, setData, onSubmit, buttonText) => (

        <form
            className="space-y-5"
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
            }}
        >

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <label className="block text-sm font-medium text-slate-700">
                    Job Title

                    <input
                        maxLength={20}
                        required
                        value={data.jobTitle || ""}
                        onChange={(e) =>
                            setData(prev => ({
                                ...prev,
                                jobTitle: e.target.value
                            }))
                        }
                        className={`${inputStyle} mt-2`}
                        placeholder="Software Engineer"
                    />
                </label>

                <label className="block text-sm font-medium text-slate-700">
                    Company Name

                    <input
                        maxLength={20}
                        required
                        value={data.companyName || ""}
                        onChange={(e) =>
                            setData(prev => ({
                                ...prev,
                                companyName: e.target.value
                            }))
                        }
                        className={`${inputStyle} mt-2`}
                        placeholder="Company name"
                    />
                </label>

            </div>

            <label className="block text-sm font-medium text-slate-700">
                Application Link

                <input
                    type="url"
                    maxLength={250}
                    value={data.link || ""}
                    onChange={(e) =>
                        setData(prev => ({
                            ...prev,
                            link: e.target.value
                        }))
                    }
                    className={`${inputStyle} mt-2`}
                    placeholder="https://company.com/careers"
                />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <label className="block text-sm font-medium text-slate-700">
                    Location

                    <select
                        required
                        value={data.location || ""}
                        onChange={(e) =>
                            setData(prev => ({
                                ...prev,
                                location: e.target.value
                            }))
                        }
                        className={`${inputStyle} mt-2`}
                    >
                        <option value="">Select Location</option>
                        <option value="Remote">Remote</option>
                        <option value="On-Site">On-Site</option>
                    </select>
                </label>

                <label className="block text-sm font-medium text-slate-700">
                    Date Applied

                    <input
                        type="date"
                        required
                        value={(data.dateApplied || "").slice(0, 10)}
                        onChange={(e) =>
                            setData(prev => ({
                                ...prev,
                                dateApplied: e.target.value
                            }))
                        }
                        className={`${inputStyle} mt-2`}
                    />
                </label>

            </div>

            <label className="block text-sm font-medium text-slate-700">
                Application Status

                <select
                    required
                    value={data.status || ""}
                    onChange={(e) =>
                        setData(prev => ({
                            ...prev,
                            status: e.target.value
                        }))
                    }
                    className={`${inputStyle} mt-2`}
                >
                    <option value="">Choose Status</option>
                    <option value="Applied">Applied</option>
                    <option value="Interviewed">Interviewed</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </label>

            <button
                type="submit"
                className={`${primaryButton} w-full mt-4`}
            >
                {buttonText}
            </button>

        </form>
    );


    return (

        <div className="min-h-screen bg-[#f7f7fc] text-slate-900">

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                />
            )}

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


            {/* Main Content */}
            <main className="min-w-0 lg:ml-64">

                {/* Top Navigation */}
                <header className="sticky top-0 z-30 bg-white/95
                                   backdrop-blur-md border-b
                                   border-violet-100">

                    <div className="flex items-center justify-between
                                    gap-4 px-4 sm:px-8 py-4">

                        <button
                            onClick={() => setSidebarOpen(true)}
                            aria-label="Open sidebar"
                            className="lg:hidden text-slate-700"
                        >
                            <Menu size={26} />
                        </button>

                        {/* Search */}
                        <div className="relative flex-1 max-w-xl">

                            <Search
                                size={20}
                                className="absolute left-4 top-1/2
                                           -translate-y-1/2 text-violet-700"
                            />

                            <input
                                type="search"
                                aria-label="Search applications"
                                placeholder="Search applications..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full rounded-xl border
                                           border-violet-200 bg-slate-50
                                           py-3 pl-12 pr-4 text-sm
                                           outline-none
                                           focus:ring-4 focus:ring-violet-100
                                           focus:border-violet-500"
                            />

                        </div>

                        {/* User Profile */}
                        <Link
                            to="/profile"
                            className="flex items-center gap-3 shrink-0"
                        >

                            <div className="w-11 h-11 rounded-full
                                            bg-gradient-to-br
                                            from-violet-500 to-indigo-800
                                            ring-2 ring-violet-500
                                            ring-offset-2 flex items-center
                                            justify-center text-white
                                            font-semibold text-lg">

                                {username.charAt(0).toUpperCase()}

                            </div>

                            <span className="hidden sm:block font-semibold">
                                {username}
                            </span>

                            <ChevronDown
                                size={16}
                                className="hidden sm:block"
                            />

                        </Link>

                    </div>

                </header>


                <div
                    id="dashboard"
                    className="p-4 sm:p-8 max-w-[1800px] mx-auto scroll-mt-24"
                >

                    {/* Greeting Section */}
                    <section className="flex flex-col md:flex-row
                                        md:items-center justify-between
                                        gap-4 mb-8">

                        <div className="text-left">

                            <h1 className="text-3xl sm:text-4xl
                                           font-bold tracking-tight
                                           text-slate-900">

                                Hello,{" "}

                                <span className="text-violet-700 text-left">
                                    {username}!
                                </span>

                            </h1>

                            <p className="text-slate-500 mt-2 text-sm sm:text-base">
                                {greeting}! Here's your job search overview.
                            </p>

                        </div>

                        <div className="flex items-center gap-3
                                        border border-violet-200
                                        rounded-xl px-4 py-3
                                        bg-white w-fit shadow-sm">

                            <CalendarDays
                                size={20}
                                className="text-violet-700"
                            />

                            <span className="text-sm font-medium">
                                {currentDate}
                            </span>

                        </div>

                    </section>


                    {/* Statistics Cards */}
                    <section className="grid grid-cols-1 sm:grid-cols-2
                                        xl:grid-cols-4 gap-5 mb-10">

                        {stats.map((stat) => {

                            const Icon = stat.icon;

                            return (

                                <div
                                    key={stat.title}
                                    className={`
                                        relative overflow-hidden
                                        rounded-2xl border border-b-[3px]
                                        bg-gradient-to-br
                                        ${stat.background}
                                        ${stat.border}
                                        p-5 shadow-sm
                                        hover:-translate-y-1
                                        hover:shadow-lg
                                        transition-all duration-300
                                    `}
                                >

                                    {/* Decorative Shape */}
                                    <div
                                        className={`
                                            absolute -bottom-16 -right-8
                                            w-48 h-32 rounded-full
                                            rotate-[-15deg] ${stat.wave}
                                        `}
                                    />

                                    <div className="relative flex items-center gap-4">

                                        <div
                                            className={`
                                                w-14 h-14 rounded-full
                                                flex items-center justify-center
                                                shrink-0 ${stat.iconBg}
                                                ${stat.iconColor}
                                            `}
                                        >
                                            <Icon size={28} />
                                        </div>

                                        <div>

                                            <p className="font-semibold text-slate-700">
                                                {stat.title}
                                            </p>

                                            <h2 className="text-4xl font-bold mt-1">
                                                {stat.number}
                                            </h2>

                                        </div>

                                    </div>

                                </div>
                            );
                        })}

                    </section>


                    {/* Applications Section */}
                    <section id="applications" className="scroll-mt-24">

                        <div className="flex flex-col sm:flex-row
                                        sm:items-center justify-between
                                        gap-4 mb-6">

                            <div className="flex items-center gap-3">

                                <div className="bg-violet-100
                                                text-violet-700
                                                rounded-xl p-3">

                                    <FileText size={28} />

                                </div>

                                <div>

                                    <h2 className="text-2xl font-bold">
                                        My Applications ({validJobs.length})
                                    </h2>

                                    <p className="text-sm text-slate-500 mt-1">
                                        Track and manage all your job applications.
                                    </p>

                                </div>

                            </div>

                            <button
                                disabled={maxJobsReached}
                                onClick={() => setOpenNewJobModal(true)}
                                className={primaryButton}
                            >
                                <Plus size={20} />
                                Add Application
                            </button>

                        </div>


                        {/* Application Table */}
                        <div className="bg-white rounded-2xl
                                        border border-violet-100
                                        shadow-lg shadow-violet-100/50
                                        overflow-hidden">

                            <div className="overflow-x-auto">

                                <table className="w-full min-w-[850px] text-left">

                                    <thead className="bg-[#f7f5fc]
                                                      border-b border-violet-100">

                                        <tr>

                                            {[
                                                { label: "Position", icon: BriefcaseBusiness },
                                                { label: "Company", icon: Building2 },
                                                { label: "Location", icon: MapPin },
                                                { label: "Date Applied", icon: CalendarDays },
                                                { label: "Link", icon: ExternalLink },
                                                { label: "Status", icon: Layers }
                                            ].map((column) => {

                                                const Icon = column.icon;

                                                return (
                                                    <th
                                                        key={column.label}
                                                        scope="col"
                                                        className="px-5 py-5 text-sm
                                                                   font-semibold
                                                                   text-slate-700"
                                                    >
                                                        <div className="flex items-center gap-2">

                                                            <Icon
                                                                size={17}
                                                                className="text-violet-700"
                                                            />

                                                            {column.label}

                                                        </div>
                                                    </th>
                                                );
                                            })}

                                            <th
                                                scope="col"
                                                className="px-5 py-5 text-sm
                                                           font-semibold text-center"
                                            >
                                                Actions
                                            </th>

                                        </tr>

                                    </thead>

                                    <tbody className="divide-y divide-slate-100">

                                        {filteredJobs.map((item) => (

                                            <tr
                                                key={item._id}
                                                className="hover:bg-violet-50/40 transition"
                                            >

                                                <td className="px-5 py-5
                                                               font-semibold text-sm">
                                                    {item.jobTitle}
                                                </td>

                                                <td className="px-5 py-5
                                                               text-sm text-slate-600">
                                                    {item.companyName}
                                                </td>

                                                <td className="px-5 py-5
                                                               text-sm text-slate-600">
                                                    {item.location}
                                                </td>

                                                <td className="px-5 py-5
                                                               text-sm text-slate-600
                                                               whitespace-nowrap">
                                                    {item.dateApplied?.slice(0, 10)}
                                                </td>

                                                <td className="px-5 py-5">

                                                    {/^https?:\/\//i.test(item.link || "") ? (
                                                        <a
                                                            href={item.link}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center
                                                                       gap-1 text-violet-700
                                                                       text-sm font-medium
                                                                       hover:underline"
                                                        >
                                                            View
                                                            <ExternalLink size={14} />
                                                        </a>
                                                    ) : (
                                                        <span className="text-slate-400">—</span>
                                                    )}

                                                </td>

                                                <td className="px-5 py-5">

                                                    <span className={`
                                                        inline-flex rounded-full
                                                        px-3 py-1.5 text-xs
                                                        font-semibold whitespace-nowrap
                                                        ${statusColors[item.status]
                                                        || "bg-slate-100 text-slate-600"}
                                                    `}>
                                                        {item.status}
                                                    </span>

                                                </td>

                                                <td className="px-5 py-5">

                                                    <div className="flex items-center
                                                                    justify-center gap-2">

                                                        <button
                                                            title="Edit application"
                                                            aria-label={`Edit ${item.jobTitle}`}
                                                            onClick={() =>
                                                                handleUpdateJob(item._id)
                                                            }
                                                            className="p-2.5 rounded-lg
                                                                       bg-violet-50
                                                                       text-violet-700
                                                                       hover:bg-violet-100
                                                                       transition"
                                                        >
                                                            <Pencil size={16} />
                                                        </button>

                                                        <button
                                                            title="Delete application"
                                                            aria-label={`Delete ${item.jobTitle}`}
                                                            onClick={() => {
                                                                if (window.confirm(
                                                                    "Delete this application?"
                                                                )) {
                                                                    handleDeleteJob(item._id);
                                                                }
                                                            }}
                                                            className="p-2.5 rounded-lg
                                                                       bg-red-50
                                                                       text-red-600
                                                                       hover:bg-red-100
                                                                       transition"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>


                            {/* Empty State */}
                            {filteredJobs.length === 0 && (

                                <div className="min-h-[340px] flex
                                                flex-col items-center
                                                justify-center text-center
                                                px-6 py-12">

                                    <div className="w-28 h-28 rounded-full
                                                    bg-violet-100 flex
                                                    items-center justify-center
                                                    mb-6">

                                        <FileSearch
                                            size={58}
                                            strokeWidth={1.6}
                                            className="text-violet-500"
                                        />

                                    </div>

                                    <h3 className="text-2xl font-bold text-slate-900">

                                        {validJobs.length === 0
                                            ? "No applications yet"
                                            : "No matching applications"}

                                    </h3>

                                    <p className="text-slate-500 mt-2
                                                  text-sm max-w-md">

                                        {validJobs.length === 0
                                            ? "Start tracking your job search by adding your first application."
                                            : "Try searching for a different company, position, or status."}

                                    </p>

                                    {validJobs.length === 0 ? (

                                        <button
                                            onClick={() => setOpenNewJobModal(true)}
                                            className={`${primaryButton} mt-6`}
                                        >
                                            <Plus size={20} />
                                            Add Your First Application
                                        </button>

                                    ) : (

                                        <button
                                            onClick={() => setSearchTerm("")}
                                            className="mt-6 text-violet-700
                                                       font-semibold hover:underline"
                                        >
                                            Clear Search
                                        </button>

                                    )}

                                </div>

                            )}


                            {/* Table Footer */}
                            <div className="flex flex-wrap items-center
                                            justify-between gap-3
                                            px-6 py-4 border-t
                                            border-slate-100 text-sm">

                                <p className="text-slate-500">
                                    Showing {filteredJobs.length} of{" "}
                                    {validJobs.length} applications
                                </p>

                                <p className={
                                    maxJobsReached
                                        ? "text-red-500 font-medium"
                                        : "text-slate-400"
                                }>
                                    {maxJobsReached
                                        ? "Maximum applications reached"
                                        : `${validJobs.length}/20 applications`}
                                </p>

                            </div>

                        </div>

                    </section>

                    <footer className="text-center text-xs
                                       text-slate-400 py-8">
                        © {new Date().getFullYear()} JobTracker.
                        Developed by Above LogiX.
                    </footer>

                </div>

            </main>


            {/* Create Job Modal */}
            {openNewJobModal && (

                <div className="fixed inset-0 z-[100]
                                bg-slate-950/50 backdrop-blur-sm
                                flex items-center justify-center p-4 text-left">

                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="create-job-title"
                        className="bg-white w-full max-w-xl
                                   max-h-[90vh] overflow-y-auto
                                   rounded-2xl shadow-2xl p-6 sm:p-8"
                    >

                        <div className="flex justify-between items-start mb-7">

                            <div className="text-center">

                                <h2
                                    id="create-job-title"
                                    className="text-2xl font-bold text-center flex-grow-1"
                                >
                                    Add Application
                                </h2>

                                <p className="text-sm text-slate-500 mt-2">
                                    Enter the details of your new job application.
                                </p>

                            </div>

                            <button
                                onClick={() => setOpenNewJobModal(false)}
                                aria-label="Close modal"
                                className="p-2 rounded-lg text-slate-400
                                           hover:bg-slate-100 hover:text-slate-800"
                            >
                                <X size={23} />
                            </button>

                        </div>

                        {renderJobForm(
                            jobApp,
                            setJobApp,
                            handleNewJob,
                            "Create Application"
                        )}

                    </div>

                </div>

            )}


            {/* Update Job Modal */}
            {openUpdateJobModal && (

                <div className="fixed inset-0 z-[100]
                                bg-slate-950/50 backdrop-blur-sm
                                flex items-center justify-center p-4">

                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="update-job-title"
                        className="bg-white w-full max-w-xl
                                   max-h-[90vh] overflow-y-auto
                                   rounded-2xl shadow-2xl p-6 sm:p-8"
                    >

                        <div className="flex justify-between items-start mb-7">

                            <div>

                                <div className="w-12 h-12 rounded-xl
                                                bg-violet-100 text-violet-700
                                                flex items-center justify-center mb-4">
                                    <Pencil size={24} />
                                </div>

                                <h2
                                    id="update-job-title"
                                    className="text-2xl font-bold"
                                >
                                    Update Application
                                </h2>

                                <p className="text-sm text-slate-500 mt-2">
                                    Edit your application details and status.
                                </p>

                            </div>

                            <button
                                onClick={() => setOpenUpdateModal(false)}
                                aria-label="Close modal"
                                className="p-2 rounded-lg text-slate-400
                                           hover:bg-slate-100 hover:text-slate-800"
                            >
                                <X size={23} />
                            </button>

                        </div>

                        {renderJobForm(
                            updateJob,
                            setUpdateJob,
                            handleSaveChanges,
                            "Save Changes"
                        )}

                    </div>

                </div>

            )}

        </div>
    );
}

export default Dashboard;
