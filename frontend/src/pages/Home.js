import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listPosts } from "../services/posts";

export default function Home() {
  const [data, setData] = useState({ total: 0, items: [] });
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("");

  async function load() {
    const res = await listPosts({
      q: q || undefined,
      tag: tag || undefined,
      limit: 20,
      offset: 0,
    });
    setData(res);
  }

  useEffect(() => {
    load(); /* eslint-disable-next-line */
  }, []);

  return (
    <div>
      <h2>Latest Posts</h2>
      <div style={{ display: "flex", gap: 8, margin: "8px 0" }}>
        <input
          placeholder="Search…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <input
          placeholder="Tag…"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
        />
        <button onClick={load}>Filter</button>
      </div>
      {!data.items.length && <p>No posts yet.</p>}
      <ul>
        {data.items.map((p) => (
          <li key={p.slug} style={{ marginBottom: 8 }}>
            <Link to={`/p/${p.slug}`}>
              <strong>{p.title}</strong>
            </Link>
            {p.tags?.length ? (
              <small> — tags: {p.tags.join(", ")}</small>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
