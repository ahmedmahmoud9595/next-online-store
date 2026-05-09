import mongoose, { Schema, models, model } from "mongoose";

export interface INotification {
  title: string;
  message: string;
  type: "info" | "promo" | "warning";
  createdAt: Date;
}

const notificationSchema = new Schema<INotification>(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ["info", "promo", "warning"],
      default: "info",
    },
  },
  { timestamps: true },
);

const Notification =
  models.Notification || model("Notification", notificationSchema);

export default Notification;
