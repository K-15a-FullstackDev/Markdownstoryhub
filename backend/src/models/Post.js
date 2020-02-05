const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    bodyMd: { type: String, required: true }, // markdown content
    tags: { type: [String], default: [] }, // array of tag strings
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    published: { type: Boolean, default: true }, // MVP: publish by default
    publishedAt: { type: Date, default: () => new Date() },
  },
  { timestamps: true }
);

PostSchema.index({ slug: 1 }, { unique: true });
PostSchema.index({ tags: 1 });
PostSchema.index({ published: 1, publishedAt: -1 });

module.exports = mongoose.model("Post", PostSchema);
