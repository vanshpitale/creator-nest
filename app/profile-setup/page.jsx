import ProfileForm from "@/components/ProfileForm";
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation';


export default async function Page() {
    const session = await getServerSession();

    if (!session) {
        redirect("/login");
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10 bg-[#fffcf2]">

            <div className="text-center mb-6">
                <h1 className="text-3xl sm:text-4xl font-bold">
                    Welcome to CreatorNest!
                </h1>
                <p className="text-black/50 mt-2">
                    Let's set up your creator profile to start receiving donations
                </p>
            </div>

            <ProfileForm />

        </div>
    );
}