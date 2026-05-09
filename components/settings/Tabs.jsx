"use client";

import { useState } from "react";
import ProfileUpdateForm from "./ProfileUpdateForm";
import PaymentUpdateForm from "./PaymentUpdateForm";

export default function Tabs() {
    const [tab, setTab] = useState("profile");

    return (
        <>
            {/* Tabs */}
            <div className="flex bg-orange-100 rounded-full p-1 w-fit mb-6 mt-6">
                <button
                    onClick={() => setTab("profile")} className={`px-6 py-2 rounded-full ${tab === "profile" ? "bg-white shadow" : ""}`}>
                    Profile
                </button>

                <button
                    onClick={() => setTab("payment")} className={`px-6 py-2 rounded-full ${tab === "payment" ? "bg-white shadow" : ""}`}>
                    Payment
                </button>
            </div>
            {tab === "profile" ? <ProfileUpdateForm /> : <PaymentUpdateForm />}
        </>
    );
}