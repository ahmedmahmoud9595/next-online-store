import mongoose, { Schema, models, model } from "mongoose";

export interface IEmailCampaign {
  subject: string;
  message: string;
  recipients: "all" | "customers" | "admins";
  createdAt: Date;
}

const emailSchema = new Schema<IEmailCampaign>(
  {
    subject: { type: String, required: true },
    message: { type: String, required: true },
    recipients: {
      type: String,
      enum: ["all", "customers", "admins"],
      default: "all",
    },
  },
  { timestamps: true },
);

const EmailCampaign =
  models.EmailCampaign || model("EmailCampaign", emailSchema);

export default EmailCampaign;
