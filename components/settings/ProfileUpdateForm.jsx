"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProfileUpdateForm() {
  const [form, setForm] = useState({
    name: "Priya Sharma",
    email: "priya@example.com",
    username: "priyasharma",
    bio: "Creating educational content for aspiring developers",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">

      <h2 className="text-lg sm:text-xl md:text-2xl font-bold">Edit Profile</h2>
      <p className="text-xs sm:text-sm text-black/50 mt-1 mb-5 sm:mb-6">
        Update your public profile information and settings
      </p>
      <form action="" method="POST">
        {/* Profile Pic */}
        <div className="flex items-center gap-6 mb-6 flex-wrap">
          <Image
            src="/profile-img-1.jpg"
            width={80}
            height={80}
            className="rounded-full"
            alt="profile"
          />

          <div>
            <label className="text-sm font-medium">Profile Picture</label>
            <input type="file" className="block mt-2 text-sm" />
            <p className="text-xs text-gray-400 mt-1">
              JPG, PNG or GIF (max 5MB)
            </p>
          </div>
        </div>

        <hr className="mb-6" />

        {/* Name + Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <label className="text-xs sm:text-sm font-medium">Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="bg-gray-50 rounded-lg px-3 sm:px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#F76700] transition"
              placeholder="Full Name" />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs sm:text-sm font-medium">Email Address</label>
            <input
              name="email"
              value={form.email}
              disabled
              className="bg-gray-50 rounded-lg px-3 sm:px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#F76700] transition"
            />
          </div>
        </div>

        {/* Username */}
        <div className="mb-6">
          <label className="text-xs sm:text-sm font-medium">Username</label>
          <div className="flex">
            <span className="px-3 py-2 text-sm text-black/50 rounded-t-lg sm:rounded-l-lg sm:rounded-tr-none">
              creatornest.com/
            </span>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              className="flex-1 bg-gray-50 rounded-lg px-3 sm:px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#F76700] transition"
            />
          </div>
        </div>

        {/* Bio */}
        <div className="mt-4 flex flex-col gap-1">
          <label className="text-xs sm:text-sm font-medium">Bio</label>
          <textarea
            name="bio"
            value={form.bio}
            onChange={handleChange}
            className="bg-gray-50 rounded-lg px-3 sm:px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#F76700] transition w-full"
          />
        </div>

        <button type="submit" className="bg-[#F76700] text-white px-5 py-2 rounded-lg mt-4">
          Save Changes
        </button>
      </form>
    </div>
  );
}