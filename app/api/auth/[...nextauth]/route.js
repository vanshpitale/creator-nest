import NextAuth from 'next-auth'
import AppleProvider from 'next-auth/providers/apple'
import FacebookProvider from 'next-auth/providers/facebook'
import GoogleProvider from 'next-auth/providers/google'
import GitHubProvider from 'next-auth/providers/github'
import mongoose from 'mongoose';
import User from '@/app/models/User'
import Payment from '@/app/models/Payment'
import { connectDB } from '@/lib/db'

export const authOptions = NextAuth({
    providers: [
        // OAuth authentication providers...
        GitHubProvider({
            clientId: process.env.GITHUB_ID,
            clientSecret: process.env.GITHUB_SECRET
        }),
        // AppleProvider({
        //     clientId: process.env.APPLE_ID,
        //     clientSecret: process.env.APPLE_SECRET
        // }),
        // FacebookProvider({
        //     clientId: process.env.FACEBOOK_ID,
        //     clientSecret: process.env.FACEBOOK_SECRET
        // }),
        // GoogleProvider({
        //     clientId: process.env.GOOGLE_ID,
        //     clientSecret: process.env.GOOGLE_SECRET
        // }),
    ],
    callbacks: {
        async signIn({ user, account, profile, email, credentials }) {
            if (account.provider === 'github') {
                //Connect to the DB
                await connectDB();

                //Check if user already exist in DB
                const currentUser = await User.findOne({ email: user.email });
                if (currentUser) {
                    // User exists, sign them in
                    user.name = currentUser.name; // Update the name from DB
                    return true;
                } else {
                    // User does not exist, create a new user
                    const newUser = new User({
                        email: user.email,
                        name: user.name || "",
                        username: user.username || "",
                        image: user.image || "",
                        isProfileComplete: false,
                    });
                    await newUser.save();
                    return true;
                }
            }
        },
        async jwt({ token, user }) {

            // Runs on first login
            if (user?.email) {
                await connectDB();

                const dbUser = await User.findOne({ email: user.email });

                if (dbUser) {
                    token.id = dbUser._id.toString();
                    token.username = dbUser.username;
                    token.isProfileComplete = dbUser.isProfileComplete;
                }
            }

            return token;
        },

        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id;
                session.user.username = token.username;
                session.user.isProfileComplete = token.isProfileComplete;
            }
            return session;
        }
    }
})

export { authOptions as GET, authOptions as POST }