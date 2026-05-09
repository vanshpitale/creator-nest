"use client";


export default function PaymentUpdateForm() {

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">

      <h2 className="font-semibold text-lg mb-1">Payment Settings</h2>
      <p className="text-black/50 text-sm mb-6">
        Configure your Razorpay payment credentials to receive donations
      </p>

      {/* Info Box */}
      <div className="border border-orange-200 bg-orange-50 p-4 rounded-lg mb-6 text-sm">
        <p>
          <span className="font-semibold">Secure Storage:</span> Your Razorpay
          credentials are encrypted and stored securely. Find your API keys in your{" "}
          <span className="text-orange-600 font-medium">Razorpay Dashboard</span>.
        </p>
      </div>

      <form action="" method="POST">
        {/* Key ID */}
        <div className="mb-4 flex flex-col">
          <label className="text-sm font-medium">Razorpay Key ID</label>
          <input
            placeholder="rzp_live_xxxxx"
            onChange={handleChange}
            className="bg-gray-50 rounded-lg px-3 sm:px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#F76700] transition"
          />
          <p className="text-xs text-black/50 mt-1">
            Starts with rzp_live_ or rzp_test_
          </p>
        </div>

        {/* Secret */}
        <div className="mb-6 flex flex-col">
          <label className="text-sm font-medium">Razorpay Secret Key</label>

          <input
            type="password"
            onChange={handleChange}
            className="bg-gray-50 rounded-lg px-3 sm:px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#F76700] transition"
            placeholder="••••••••••••"
          />

          <p className="text-xs text-black/50 mt-1">
            Never share this key
          </p>
        </div>

        {/* Warning */}
        <div className="bg-yellow-50 border border-yellow-300 p-4 rounded-lg text-sm mb-6">
          <span className="font-semibold">Security Notice:</span> Never share your
          Razorpay secret key with anyone.
        </div>

        <button className="bg-[#F76700] text-white px-5 py-2 rounded-lg">
          Update Payment Settings
        </button>
      </form>
    </div>
  );
}