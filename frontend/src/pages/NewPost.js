import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import { isAuthed } from "../auth";
import { createPost } from "../services/posts";
import { Link } from "react-router-dom";

export default function NewPost() {
  const history = useHistory();
  const [form, setForm] = useState({
    title: "",
    tags: "",
    bodyMd: "# New Post",
    published: true,
  });
  const [saving, setSaving] = useState(false);

  if (!isAuthed()) {
    return (
      <p>
        Please <Link to="/login">login</Link> to create a post.
      </p>
    );
  }

  function onChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        bodyMd: form.bodyMd,
        tags: form.tags
          ? form.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          : [],
        published: !!form.published,
      };
      const created = await createPost(payload);
      history.push(`/p/${created.slug}`);
    } catch (e) {
      alert("Create failed (maybe duplicate title/slug?)");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      style={{ display: "grid", gap: 8, maxWidth: 700 }}
    >
      <h2>New Post</h2>
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={onChange}
        required
      />
      <input
        name="tags"
        placeholder="tags,comma,separated"
        value={form.tags}
        onChange={onChange}
      />
      <label>
        <input
          type="checkbox"
          name="published"
          checked={form.published}
          onChange={onChange}
        />{" "}
        Published
      </label>
      <textarea
        name="bodyMd"
        rows="12"
        value={form.bodyMd}
        onChange={onChange}
      />
      <button disabled={saving}>{saving ? "Publishing…" : "Publish"}</button>
    </form>
  );
}
