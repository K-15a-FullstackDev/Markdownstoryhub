const express = require("express");
const router = express.Router();
const Post = require("../models/Post");
const { requireAuth } = require("../middleware/requireAuth");
const { slugify } = require("../utils/slugify");
const { requiredStr, strArrayOrEmpty } = require("../utils/validate");

// CREATE (protected)
router.post("/", requireAuth, async (req, res) => {
  try {
    const { title, bodyMd, tags = [], published = true } = req.body || {};
    const errs = [
      requiredStr("title", title),
      requiredStr("bodyMd", bodyMd),
      strArrayOrEmpty("tags", tags),
    ].filter(Boolean);
    if (errs.length) return res.status(400).json({ errors: errs });

    const slug = slugify(title);
    const exists = await Post.findOne({ slug });
    if (exists)
      return res
        .status(409)
        .json({ error: "slug already exists (try another title)" });

    const doc = await Post.create({
      title: title.trim(),
      slug,
      bodyMd,
      tags: (tags || []).map((t) => t.toLowerCase().trim()).filter(Boolean),
      authorId: req.user.uid,
      published: !!published,
      publishedAt: published ? new Date() : null,
    });
    res.status(201).json(doc);
  } catch (err) {
    console.error("create post failed", err);
    res.status(500).json({ error: "create post failed" });
  }
});

// LIST (public) — supports ?q=&tag=&limit=&offset=
router.get("/", async (req, res) => {
  try {
    const { q, tag } = req.query;
    const limit = Math.min(Number(req.query.limit) || 10, 50);
    const offset = Math.max(Number(req.query.offset) || 0, 0);

    const where = { published: true };
    if (tag) where.tags = tag.toLowerCase().trim();
    if (q && q.trim()) {
      where.$or = [
        { title: { $regex: q.trim(), $options: "i" } },
        { bodyMd: { $regex: q.trim(), $options: "i" } },
      ];
    }

    const total = await Post.countDocuments(where);
    const items = await Post.find(where)
      .sort({ publishedAt: -1, _id: -1 })
      .skip(offset)
      .limit(limit)
      .select("title slug tags publishedAt createdAt updatedAt");

    res.json({ total, items, limit, offset });
  } catch (err) {
    console.error("list posts failed", err);
    res.status(500).json({ error: "list posts failed" });
  }
});

// READ by slug (public)
router.get("/:slug", async (req, res) => {
  try {
    const doc = await Post.findOne({ slug: req.params.slug, published: true });
    if (!doc) return res.status(404).json({ error: "not found" });
    res.json(doc);
  } catch (err) {
    console.error("get post failed", err);
    res.status(500).json({ error: "get post failed" });
  }
});

// UPDATE (protected)
router.put("/:id", requireAuth, async (req, res) => {
  try {
    const { title, bodyMd, tags, published } = req.body || {};
    const update = {};
    if (title != null) {
      const err = requiredStr("title", title);
      if (err) return res.status(400).json({ errors: [err] });
      update.title = title.trim();
      update.slug = slugify(title);
    }
    if (bodyMd != null) {
      const err = requiredStr("bodyMd", bodyMd);
      if (err) return res.status(400).json({ errors: [err] });
      update.bodyMd = bodyMd;
    }
    if (tags != null) {
      const err = strArrayOrEmpty("tags", tags);
      if (err) return res.status(400).json({ errors: [err] });
      update.tags = tags
        .map((t) => String(t).toLowerCase().trim())
        .filter(Boolean);
    }
    if (published != null) {
      update.published = !!published;
      if (update.published && !req.body.publishedAt)
        update.publishedAt = new Date();
      if (!update.published) update.publishedAt = null;
    }

    // only author can edit (MVP: compare ids as strings)
    const doc = await Post.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: "not found" });
    if (String(doc.authorId) !== String(req.user.uid))
      return res.status(403).json({ error: "forbidden" });

    // if title changed -> check slug uniqueness
    if (update.slug && update.slug !== doc.slug) {
      const clash = await Post.findOne({ slug: update.slug });
      if (clash) return res.status(409).json({ error: "slug already exists" });
    }

    Object.assign(doc, update);
    await doc.save();
    res.json(doc);
  } catch (err) {
    console.error("update post failed", err);
    res.status(500).json({ error: "update post failed" });
  }
});

// DELETE (protected)
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const doc = await Post.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: "not found" });
    if (String(doc.authorId) !== String(req.user.uid))
      return res.status(403).json({ error: "forbidden" });
    await doc.deleteOne();
    res.status(204).end();
  } catch (err) {
    console.error("delete post failed", err);
    res.status(500).json({ error: "delete post failed" });
  }
});

module.exports = router;
