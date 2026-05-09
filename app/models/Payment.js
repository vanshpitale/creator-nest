import mongoose from "mongoose";
const { Schema, model } = mongoose;

const PaymentSchema = new Schema(
  {
    supporterName: {
      type: String,
      required: true,
    },

    creator: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    message: {
      type: String,
    },

    razorpayOrderId: {
      type: String,
    },

    // razorpayPaymentId: {
    //   type: String,
    // },

    // razorpaySignature: {
    //   type: String,
    // },

    done: {
      type: Boolean,
      default: false
    },
  },
  { timestamps: true }
);

export default mongoose.models.Payment || mongoose.model("Payment", PaymentSchema);