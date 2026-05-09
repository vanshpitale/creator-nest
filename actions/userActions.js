"use server"

import Razorpay from "razorpay"
import Payment from "@/app/models/Payment"
import { connectDB } from "@/lib/db"
import User from "@/app/models/User"

export const initiate = async (amount, to_username, paymentform) => {
    await connectDB();
    var instance = new Razorpay({ key_id: process.env.KEY_ID, key_secret: process.env.KEY_SECRET })

    let options = {
        amount: Number.parseInt(amount),
        currency: "INR",
    }

    let x = await instance.orders.create(options);

    // create a payment object which shows a pending payment in the DB
    await Payment.create({
        razorpayOrderId: x.id,
        amount: x.amount,
        supporterName: to_username,
        name: paymentform.name,
        message: paymentform.message,
    });

    return x;
}