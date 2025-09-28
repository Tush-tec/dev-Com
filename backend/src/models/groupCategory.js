import mongoose, { mongo, Schema } from "mongoose";

const parentCategory = new Schema(
  {
    name: {
      type: String,
    },
    title: {
      type: String,
    },
    slug: {
      type: String,
    },
    images: {
      type: String,
    },
    multipleImages: [
      {
        url: {
          type: String,
          required: true,
        },
        altText: {
          type: String,
          default: "",
        },
        isPrimary: {
          type: Boolean,
          default: false,
        },
      },
    ],
    video: {
      type: String,
    },
    shortDescription: {
      type: String,
    },
    description: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    characteristics: {
      materials: [
        {
          type: String,
          trim: true,
        },
      ],

      styles: [
        {
          type: String,
          trim: true,
        },
      ],

      roomTypes: [
        {
          type: String,
          trim: true,
        },
      ],

      colors: [
        {
          type: String,
          trim: true,
        },
      ],
    },
  },
  {
    timestamps: true,
  }
);

export const ParentCategory = mongoose.model("ParentCategory", parentCategory);
