import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center bg-[#fffcf2] px-4">

        <div className="text-center max-w-xl w-full">
          <h1 className="text-4xl sm:text-6xl font-bold">
            Support creators <span className="text-[#F76700]">you love</span>
          </h1>
        </div>
        <p className="text-center text-xl max-w-xl w-full text-black/50 mt-4">
          CreatorNest makes it easy to send appreciation with a simple donation. Build your community and receive support from your fans.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-6">
          <button className="w-full sm:w-auto text-white bg-[#F76700] box-border border border-transparent hover:bg-[#F76700]/80 font-medium leading-5 rounded-xl px-4 py-2 focus:outline-none cursor-pointer">
            Start Receiving Donations
          </button>
          <button className="w-full sm:w-auto font-medium border px-6 py-3 rounded-xl">
            Explore Creators
          </button>
        </div>

      </div>


      <div className="flex flex-col justify-center items-center gap-4 py-16 sm:py-20 px-4 sm:px-6">

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center">
          How it works
        </h2>
        <p className="text-base sm:text-lg text-black/50 text-center max-w-xl">
          Three simple steps to start receiving support from your community
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 w-full max-w-5xl">

          <div className="flex flex-col items-center gap-2 border-2 border-black/10 hover:border-[#F76700] transition-all duration-300 hover:shadow-xl rounded-xl py-6 px-6 text-center">
            <Image src="/group.svg" width={100} height={100} alt="group icon" />
            <h3 className="text-lg sm:text-xl font-bold text-[#2e2e2e] text-center">
              1. Create your page
            </h3>
            <p className="text-sm sm:text-base text-black/50">
              Set up your creator profile in minutes with your bio, social links, and payment details.
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 border-2 border-black/10 hover:border-[#F76700] transition-all duration-300 hover:shadow-xl rounded-xl py-6 px-6 text-center">
            <Image src="/lighting.svg" width={100} height={100} alt="lightning icon" />
            <h3 className="text-lg sm:text-xl font-bold text-[#2e2e2e] text-center">
              2. Share your link
            </h3>
            <p className="text-sm sm:text-base text-black/50">
              Share your unique CreatorNest link with your audience across all platforms.
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 border-2 border-black/10 hover:border-[#F76700] transition-all duration-300 hover:shadow-xl rounded-xl py-6 px-6 text-center">
            <Image src="/grow.svg" width={100} height={100} alt="grow icon" />
            <h3 className="text-lg sm:text-xl font-bold text-[#2e2e2e] text-center">
              3. Receive support
            </h3>
            <p className="text-sm sm:text-base text-black/50">
              Get donations instantly and withdraw your earnings whenever you want.
            </p>
          </div>

        </div>
      </div>


      <div className="flex flex-col justify-center items-center gap-4 bg-[#fffcf2] py-16 sm:py-20 px-4 sm:px-6">

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center">
          Featured Creators
        </h2>
        <p className="text-base sm:text-lg text-black/50 text-center max-w-xl">
          Join thousands of creators already receiving support
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 w-full max-w-5xl">

          <div className="flex flex-col items-center bg-white gap-2 border-2 border-black/10 rounded-xl py-6 px-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-center">
            <Image
              className="rounded-full border-4 border-[#fffcf2]"
              src="/profile-img-1.jpg"
              width={80}
              height={80}
              alt="Priya Sharma"
              priority
            />
            <h3 className="text-lg sm:text-xl font-bold text-[#2e2e2e]">
              Priya Sharma
            </h3>
            <p className="text-sm sm:text-base text-black/50 font-semibold">@priyasharma</p>
            <p className="text-sm sm:text-base text-black/50 font-semibold">
              Creating educational content for aspiring developers
            </p>
            <p className="text-sm text-black/50 font-semibold">234 supporters</p>
            <button className="w-full text-white bg-[#F76700] hover:bg-[#F76700]/80 rounded-xl text-sm px-4 py-2 cursor-pointer">
              Support
            </button>
          </div>

          <div className="flex flex-col items-center bg-white gap-2 border-2 border-black/10 rounded-xl py-6 px-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-center">
            <Image
              className="rounded-full border-4 border-[#fffcf2]"
              src="/profile-img-3.jpg"
              width={80}
              height={80}
              alt="Rohan Mehta"
              priority
            />
            <h3 className="text-lg sm:text-xl font-bold text-[#2e2e2e]">
              Rohan Mehta
            </h3>
            <p className="text-sm sm:text-base text-black/50 font-semibold">@rohanmehta</p>
            <p className="text-sm sm:text-base text-black/50 font-semibold">
              Building open source tools for the community
            </p>
            <p className="text-sm text-black/50 font-semibold">189 supporters</p>
            <button className="w-full text-white bg-[#F76700] hover:bg-[#F76700]/80 rounded-xl text-sm px-4 py-2 cursor-pointer">
              Support
            </button>
          </div>

          <div className="flex flex-col items-center bg-white gap-2 border-2 border-black/10 rounded-xl py-6 px-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-center">
            <Image
              className="rounded-full border-4 border-[#fffcf2]"
              src="/profile-img-2.jpg"
              width={80}
              height={80}
              alt="Ananya Singh"
              priority
            />
            <h3 className="text-lg sm:text-xl font-bold text-[#2e2e2e]">
              Ananya Singh
            </h3>
            <p className="text-sm sm:text-base text-black/50 font-semibold">@ananyasingh</p>
            <p className="text-sm sm:text-base text-black/50 font-semibold">
              Music composer sharing original compositions
            </p>
            <p className="text-sm text-black/50 font-semibold">567 supporters</p>
            <button className="w-full text-white bg-[#F76700] hover:bg-[#F76700]/80 rounded-xl text-sm px-4 py-2 cursor-pointer">
              Support
            </button>
          </div>

        </div>
      </div>


      <div className="flex flex-col lg:flex-row justify-center items-center gap-10 py-16 sm:py-20 px-4 max-w-5xl mx-auto">

        <div className="flex flex-col gap-4 sm:gap-6 w-full max-w-xl text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
            Safe and secure payments
          </h2>
          <p className="text-base sm:text-lg text-black/50">
            Your supporters' donations are processed securely, and you get fast payouts directly to your account.
          </p>
          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <Image src="/shield.svg" width={50} height={50} alt="shield icon" />
              <div>
                <p className="text-base sm:text-lg font-bold">
                  Secure payments
                </p>
                <p className="text-sm sm:text-base text-black/50">
                  Bank-grade encryption for all transactions
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Image src="/lighting1.svg" width={50} height={50} alt="lighting icon" />
              <div>
                <p className="text-base sm:text-lg font-bold text-[#2e2e2e]">
                  Fast payouts
                </p>
                <p className="text-sm sm:text-base text-black/50">
                  Withdraw your earnings anytime, no delays
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Image src="/dollar.svg" width={50} height={50} alt="dollar icon" />
              <div>
                <p className="text-base sm:text-lg font-bold">
                  Low fees
                </p>
                <p className="text-sm sm:text-base text-black/50">
                  Keep more of what you earn
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full max-w-xl">
          <div className="bg-linear-to-r from-[#fae4d7] to-[#fffcf2] rounded-3xl p-4 sm:p-6">
            <div className="flex flex-col items-center justify-center gap-4 bg-white rounded-3xl p-6">
              <Image src="/shield-round.svg" width={80} height={80} alt="secure icon"/>
              <h2 className="text-xl sm:text-2xl font-bold">
                100% Secure
              </h2>
              <p className="text-sm sm:text-base text-black/50 text-center">
                Your data is protected with industry-leading security
              </p>
            </div>
          </div>
        </div>

      </div>
    </>
  );
};