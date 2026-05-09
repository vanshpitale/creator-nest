import SupportModal from '@/components/SupportModal';
import Image from 'next/image';
import React from 'react'

const Username = async ({ params }) => {
    const { username } = await params;
    return (
        <div className='bg-[#fffcf2] py-16 px-8'>
            <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-black/10">
                <div className="h-32 sm:h-40 bg-[#F76700]"></div>
                <div className="relative px-4 sm:px-6 pb-6">
                    <div className="absolute -top-12 sm:-top-16 left-1/2 sm:left-6 transform -translate-x-1/2 sm:translate-x-0">
                        <Image src="/profile-img-1.jpg" alt='profile-image' width={50} height={50} className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white object-cover" />
                    </div>

                    <div className="pt-16 sm:pt-20 text-center sm:text-left">

                        <h2 className="text-2xl sm:text-3xl font-bold">{username}</h2>
                        <p className="text-black/50">@{username}</p>

                        <p className="mt-4 max-w-2xl mx-auto sm:mx-0">
                            Hi! I'm {username}, a software developer and educator passionate about making tech accessible...
                        </p>

                        <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-4">
                            <button className="px-4 py-2 bg-[#F76700]/5 hover:bg-[#F76700]/15 rounded-lg flex items-center justify-center gap-1 cursor-pointer">
                                <Image src="/twitter-icon.svg" alt="Twitter" width={20} height={20} />
                                Twitter
                            </button>
                            <button className="px-4 py-2 bg-[#F76700]/5 hover:bg-[#F76700]/15 rounded-lg flex items-center justify-center gap-1 cursor-pointer">
                                <Image src="/instagram-icon.svg" alt="Instagram" width={20} height={20} />
                                Instagram
                            </button>
                            <button className="px-4 py-2 bg-[#F76700]/5 hover:bg-[#F76700]/15 rounded-lg flex items-center justify-center gap-1 cursor-pointer">
                                <Image src="/youtube-icon.svg" alt="YouTube" width={20} height={20} />
                                YouTube
                            </button>
                            <button className="px-4 py-2 bg-[#F76700]/5 hover:bg-[#F76700]/15 rounded-lg flex items-center justify-center gap-1 cursor-pointer">
                                <Image src="/website-icon.svg" alt="Website" width={20} height={20} />
                                Website
                            </button>
                        </div>

                        <div className="flex justify-center sm:justify-start gap-8 sm:gap-10 mt-6">
                            <div>
                                <p className="text-[#F76700] text-xl sm:text-2xl font-bold">₹45,230</p>
                                <p className="text-black/50 text-sm">Total support</p>
                            </div>

                            <div>
                                <p className="text-[#F76700] text-xl sm:text-2xl font-bold">234</p>
                                <p className="text-black/50 text-sm">Supporters</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-black/10">
                    <h3 className="text-xl font-bold mb-6">Support Priya</h3>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        {["₹50", "₹100", "₹500", "Custom"].map((amt) => (
                            <button key={amt} className="py-4 border border-black/20 rounded-xl font-semibold hover:border-[#F76700] hover:bg-[#F76700]/10 transition cursor-pointer">
                                {amt}
                            </button>
                        ))}
                    </div>
                    <SupportModal />
                    <p className="text-sm text-black/50 text-center mt-4">
                        Secure payment via UPI, Cards, and more
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-black/10">
                    <h3 className="text-xl font-bold mb-6">Recent Supporters</h3>
                    <div className="max-h-100 overflow-y-auto pr-2 space-y-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex items-start gap-4 bg-[#F76700]/5 p-4 rounded-xl">
                                <div className="w-10 h-10 rounded-full bg-[#F76700]/15 flex items-center justify-center font-semibold">
                                    A
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center">
                                        <h4 className="font-medium">Amit P.</h4>
                                        <span className="text-[#f76700] text-sm font-semibold bg-[#F76700]/15 px-2 py-0.5 rounded-full">₹100</span>
                                    </div>
                                    <p className="text-black/50 text-sm">
                                        Your work helped me land my first job!
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Username