import mongoose, { Schema, models, model } from "mongoose";

const VaultEntrySchema = new Schema(
  {
    platform: { type: String, required: true, trim: true },
    username: { type: String, default: "", trim: true },
    password: { type: String, required: true }, // encrypted
  },
  { timestamps: true }
);

export default models.VaultEntry || model("VaultEntry", VaultEntrySchema);