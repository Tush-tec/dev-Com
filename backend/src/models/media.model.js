import mongoose, { Schema } from "mongoose";

const mediaSchema = new Schema(
  {
    images: {
      type: String,
    },
    video: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export const Media = mongoose.model("Media", mediaSchema);
