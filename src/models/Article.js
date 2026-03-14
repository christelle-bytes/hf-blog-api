//7//
// src/models/Article.js
import mongoose from "mongoose";

const { Schema } = mongoose;

const articleSchema = new Schema(
    {
        title: { type: String, required: true, trim: true, minlength: 3 },
        content: { type: String, required: true, minlength: 10 },
        tags: { type: [String], default: [] },
        published: { type: Boolean, default: false }
    },
    { timestamps: true }
);

export const Article = mongoose.model("Article",articleSchema)