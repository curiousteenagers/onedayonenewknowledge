<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Idea 3 — One Day, One New Knowledge</title>
  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #ffffff;
      color: #26393d;
    }

    .site-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.1rem 2rem;
      border-bottom: 1px solid #e5ecec;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .brand {
      font-weight: 600;
      text-decoration: none;
      color: #26393d;
    }

    .nav {
      display: flex;
      gap: 1.5rem;
      flex-wrap: wrap;
    }

    .nav a {
      text-decoration: none;
      color: #4b656a;
    }

    .nav a:hover {
      color: #26393d;
    }

    .idea-content {
      max-width: 780px;
      margin: 2.5rem auto 0;
      padding: 0 1rem;
    }

    .comments-section {
      max-width: 780px;
      margin: 2.5rem auto;
      padding: 0 1rem;
    }

    .comments-card {
      background: #d7e6e7;
      border-radius: 6px;
      padding: 2rem;
    }

    .comments-title {
      margin: 0 0 1.25rem;
      font-size: 1.6rem;
      font-weight: 500;
      color: #26393d;
    }

    .comments-form {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .comments-form input,
    .comments-form textarea {
      width: 100%;
      padding: 0.75rem 0.9rem;
      border: 1px solid #b8c9cb;
      border-radius: 4px;
      background: #eef4f4;
      color: #26393d;
      font: inherit;
    }

    .comments-form textarea {
      min-height: 120px;
      resize: vertical;
    }

    .comments-submit {
      margin-top: 0.5rem;
      width: 100%;
      padding: 0.85rem 1rem;
      border: none;
      border-radius: 4px;
      background: #6c8f8e;
      color: #ffffff;
      font: inherit;
      font-weight: 500;
      cursor: pointer;
    }

    .comments-submit:hover {
      background: #5b7c7b;
    }

    .comments-list {
      margin-top: 1.75rem;
      display: flex;
      flex-direction: column;
      gap: 0.9rem;
    }

    .comments-list article {
      background: #f4f8f8;
      border-radius: 4px;
      padding: 0.9rem 1rem;
      color: #26393d;
    }

    .comments-list p {
      margin: 0.4rem 0 0;
      white-space: pre-line;
    }
  </style>
</head>
<body>
  <header class="site-header">
    <a class="brand" href="index.html">One Day, One New Knowledge</a>
    <nav class="nav" aria-label="Primary">
      <a href="index.html">Home</a>
      <a href="categories.html">Categories</a>
      <a href="idea-3.html">Daily Idea</a>
      <a href="archive.html">Archive</a>
      <a href="about.html">About</a>
    </nav>
  </header>

  <main class="idea-content">
    <h1>Idea Title</h1>
    <p>Replace this placeholder with the text of your idea.</p>
  </main>

  <section class="comments-section" aria-label="Discussion and comments">
    <div class="comments-card">
      <h2 class="comments-title">Discussion & Comments</h2>

      <form id="comment-form" class="comments-form">
        <input
          id="comment-name"
          type="text"
          name="author"
          placeholder="Your name"
          required
        />

        <input
          id="comment-email"
          type="email"
          name="email"
          placeholder="Your email (optional)"
        />

        <textarea
          id="comment-body"
          name="content"
          rows="4"
          placeholder="Share your thoughts..."
          required
        ></textarea>

        <button type="submit" class="comments-submit">Post Comment</button>
      </form>

      <div id="comments-list" class="comments-list" aria-live="polite"></div>
    </div>
  </section>

  <script type="module" src="comments.js"></script>
</body>
</html>
