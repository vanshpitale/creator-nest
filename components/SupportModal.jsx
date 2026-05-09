"use client";

import Image from "next/image";
import { useState } from "react";

export default function SupportModal() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setOpen(true)} className="w-full py-4 bg-[#F76700] text-white rounded-xl font-semibold hover:bg-[#F76700]/80 transition cursor-pointer flex items-center justify-center gap-2">
                <Image src="/heart.svg" alt="Heart Icon" width={18} height={18} />Support Now
            </button>

            {open && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 text-[#2e2e2e] p-4">
                    <div className="bg-white w-full max-w-lg rounded-2xl p-6 relative">
                        {/* Close */}
                        <button
                            onClick={() => setOpen(false)} className="absolute top-4 right-4 cursor-pointer font-semibold text-gray-500 hover:text-gray-700 transition">
                            ✕
                        </button>
                        <h2 className="text-xl sm:text-2xl font-bold mb-4">
                            Support Priya Sharma
                        </h2>
                        <p className="text-sm font-semibold mb-1">Donation Amount (₹)</p>
                        <input type="number" placeholder="Amount" className="w-full bg-gray-50 rounded-xl p-3 mb-4" />
                        <p className="text-sm font-semibold mb-1">Your Name</p>
                        <input type="text" placeholder="Enter your name" className="w-full bg-gray-50 rounded-xl p-3 mb-4" />
                        <p className="text-sm font-semibold mb-1">Leave a message</p>
                        <input type="text" placeholder="Say something nice..." className="w-full bg-gray-50 rounded-xl p-3 mb-4" />

                        <button className="w-full bg-orange-500 text-white py-3 rounded-xl">
                            Pay Now
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}

