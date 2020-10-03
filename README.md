# MarkdownStoryHub

Simple markdown blog with tags and basic auth. One repo: `/backend`, `/frontend`.

## Why

A lightweight blog engine for long-form notes in Markdown with public reading and protected authoring.

## Tech

- **Frontend:** React 17 (CRA), react-router-dom v5, marked + DOMPurify
- **Backend:** Node.js (Express), MongoDB (Mongoose)
- **Auth:** JWT (register/login), protected write endpoints
- **Features:** Posts (markdown, tags), public list/read, author login, create post

### Backend

cd backend

# .env

# PORT=4010

# MONGO_URI=mongodb://127.0.0.1:27017/markdownstoryhub

# JWT_SECRET=please-change

# JWT_EXPIRES=7d

npm i
npm run dev

```

```
