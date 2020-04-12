import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DOMPurify from "dompurify";
import { marked } from "marked";
import { getPost } from "../services/posts";

export default function Post() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const p = await getPost(slug);
        setPost(p);
      } catch (e) {
        setPost({ error: "not found" });
      }
    })();
  }, [slug]);

  if (!post) return <p>Loading…</p>;
  if (post.error) return <p>Post not found.</p>;

  const html = DOMPurify.sanitize(marked(post.bodyMd || ""));

  return (
    <article>
      <h2>{post.title}</h2>
      {post.tags?.length ? (
        <p>
          <small>tags: {post.tags.join(", ")}</small>
        </p>
      ) : null}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
