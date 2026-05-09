import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation';
import { connectDB } from '@/lib/db';
import User from '../models/User';

export default async function ProtectedLayout({ children }) {
    const session = await getServerSession();

    if (!session) {
        redirect("/login");
    }

    await connectDB();
    const currentUser = await User.findOne({ email: session.user.email });

    // ❌ First-time user → force profile setup
    if (!currentUser.isProfileComplete) {
        redirect("/profile-setup");
    }

    return (
        <div className='bg-[#fffcf2]'>
            {children}
        </div>
    );
}
