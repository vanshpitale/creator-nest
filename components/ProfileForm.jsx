"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProfileForm() {
    const [form, setForm] = useState({});

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-8 sm:py-10">

            <div className="w-full max-w-3xl bg-white rounded-2xl shadow-md p-5 sm:p-6 md:p-8">

                <h2 className="text-lg sm:text-xl md:text-2xl font-bold">
                    Complete Your Profile
                </h2>
                <p className="text-xs sm:text-sm text-black/50 mt-1 mb-5 sm:mb-6">
                    Fill in your details below. All fields are required to start receiving donations.
                </p>
                <form action="" method="POST">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        {/* Full Name */}
                        <div className="flex flex-col gap-1">
                            <label className="text-xs sm:text-sm font-medium">Full Name</label>
                            <input
                                value={form.name ? form.name : ""} onChange={handleChange}
                                name="name"
                                type="text"
                                placeholder="Enter your full name"
                                className="bg-gray-50 rounded-lg px-3 sm:px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#F76700] transition"
                            />
                        </div>

                        {/* Email */}
                        <div className="flex flex-col gap-1">
                            <label className="text-xs sm:text-sm font-medium">Email Address</label>
                            <input
                                value={form.email ? form.email : ""} onChange={handleChange}
                                name="email"
                                type="email"
                                disabled
                                placeholder="you@example.com"
                                className="bg-gray-50 rounded-lg px-3 sm:px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#F76700] transition"
                            />
                        </div>

                    </div>

                    <div className="mt-4 flex flex-col gap-1">
                        <label className="text-xs sm:text-sm font-medium">Username</label>

                        <div className="flex flex-col sm:flex-row">
                            <span className="px-3 py-2 text-sm text-black/50 rounded-t-lg sm:rounded-l-lg sm:rounded-tr-none">
                                creatornest.com/
                            </span>
                            <input
                                value={form.username ? form.username : ""} onChange={handleChange}
                                name="username"
                                type="text"
                                placeholder="username"
                                className="flex-1 bg-gray-50 rounded-lg px-3 sm:px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                            />
                        </div>

                        <p className="text-xs text-black/50">
                            Choose a unique username for your creator page
                        </p>
                    </div>
                    <div className="mt-4 flex flex-col gap-1">
                        <label className="text-xs sm:text-sm font-medium">Bio</label>

                        <textarea
                            value={form.bio ? form.bio : ""} onChange={handleChange}
                            name="bio"
                            type="text"
                            placeholder="Tell us about yourself"
                            className="flex-1 bg-gray-50 rounded-lg px-3 sm:px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                        />
                    </div>

                    <div className="mt-4 flex flex-col gap-1">
                        <label className="text-xs sm:text-sm font-medium">Profile Picture</label>
                        <input
                            type="file"
                            className="rounded-lg px-3 sm:px-4 py-2 text-sm bg-gray-50"
                        />
                        <p className="text-xs text-black/50">
                            Upload a profile picture (max 5MB)
                        </p>
                    </div>

                    <div className="mt-6 bg-orange-50 border border-orange-200 rounded-xl p-3 sm:p-4">
                        <p className="text-xs sm:text-sm text-gray-700">
                            <span className="font-semibold">Payment Setup:</span> Enter your Razorpay credentials to receive donations. You can find these in your{" "}
                            <span className="text-[#F76700] font-medium cursor-pointer">
                                Razorpay Dashboard
                            </span>
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">

                        <div className="flex flex-col gap-1">
                            <label className="text-xs sm:text-sm font-medium">Razorpay ID</label>
                            <input
                                value={form.razorpayId ? form.razorpayId : ""} onChange={handleChange}
                                name="razorpayId"
                                type="text"
                                placeholder="rzp_live_xxxxx"
                                className="bg-gray-50 rounded-lg px-3 sm:px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#F76700] transition"
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-xs sm:text-sm font-medium">Razorpay Secret</label>
                            <input
                                value={form.razorpaySecret ? form.razorpaySecret : ""} onChange={handleChange}
                                name="razorpaySecret"



                                type="password"
                                placeholder="Enter your secret key"
                                className="bg-gray-50 rounded-lg px-3 sm:px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#F76700] transition"
                            />
                        </div>

                    </div>

                    <button type="submit" className="w-full mt-6 bg-[#F76700] hover:bg-[#F76700]/90 text-white py-2.5 sm:py-3 text-sm sm:text-base rounded-xl font-medium">
                        Complete Setup & Go to Dashboard
                    </button>

                    <p className="text-[10px] sm:text-xs text-gray-400 text-center mt-3">
                        By continuing, you agree to CreatorNest's{" "}
                        <span className="text-orange-500 cursor-pointer">Terms of Service</span> and{" "}
                        <span className="text-orange-500 cursor-pointer">Privacy Policy</span>
                    </p>
                </form>
            </div>
        </div>
    );
}