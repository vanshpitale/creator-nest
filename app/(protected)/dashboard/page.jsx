import Chart from "@/components/Chart";
import Image from "next/image";

export default function DashboardPage() {
    return (
        <div className="p-4 sm:p-6 md:p-8 min-h-screen space-y-6 max-w-5xl mx-auto">

            {/* Header */}
            <div>
                <h1 className="text-3xl sm:text-4xl font-bold">
                    Welcome back, Priya!
                </h1>
                <p className="text-black/50 text-base sm:text-lg">
                    Here's what's happening with your CreatorNest
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                {/* Card */}
                <div className="bg-white p-5 rounded-xl shadow-sm space-y-2">
                    <div className="flex justify-between items-center">
                        <Image src="/dollar.svg" alt="Dollar Sign" width={45} height={45} />
                        <span className="text-green-600 text-xs bg-green-100 px-2 py-1 rounded-full">
                            +12.5%
                        </span>
                    </div>
                    <p className="text-black/50 text-sm sm:text-base">Total Earnings</p>
                    <h2 className="text-xl sm:text-2xl  font-bold text-[#F76700]">₹45,230</h2>
                </div>

                {/* Card */}
                <div className="bg-white p-5 rounded-xl shadow-sm space-y-2">
                    <div className="flex justify-between items-center">
                        <Image src="/users.svg" alt="Users Icon" width={45} height={45} />
                        <span className="text-green-600 text-xs bg-green-100 px-2 py-1 rounded-full">
                            +8.2%
                        </span>
                    </div>
                    <p className="text-black/50 text-sm sm:text-base">Supporters</p>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#F76700]">234</h2>
                </div>

                {/* Card */}
                <div className="bg-white p-5 rounded-xl shadow-sm space-y-2">
                    <div className="flex justify-between items-center">
                        <Image src="/growth.svg" alt="Growth Icon" width={45} height={45} />
                        <span className="text-green-600 text-xs bg-green-100 px-2 py-1 rounded-full">
                            This month
                        </span>
                    </div>
                    <p className="text-black/50 text-sm sm:text-base">This Month</p>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#F76700]">₹15,230</h2>
                </div>

            </div>

            <Chart />

            <div className="bg-white rounded-2xl shadow-sm p-5 border-black/10">
                <h3 className="text-xl font-bold mb-6">Recent Supporters</h3>
                <div className="max-h-100 overflow-y-auto pr-2 space-y-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="flex items-start gap-4 bg-[#fffcf2] p-4 rounded-xl">
                            <div className="w-10 h-10 rounded-full bg-[#F76700]/10 flex items-center justify-center font-semibold">
                                A
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-center">
                                    <h4 className="font-medium">Amit P.</h4>
                                    <span className="text-[#f76700] text-sm font-semibold bg-[#F76700]/10 px-2 py-0.5 rounded-full">₹100</span>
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
    );
}