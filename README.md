# Wire EDM Business Landing Page

A simple landing page for a Wire EDM business, built with Next.js and Tailwind CSS.

## Features

- Hero section
- Services
- Gallery (replace with your images)
- Contact form (connect to Formspree/Getform for submissions)
- Footer (update social/map links)

## Getting Started

1. **Install dependencies**

```bash
npm install
```

2. **Run locally**

```bash
npm run dev
```

3. **Edit content**

Replace `lorem ipsum` and placeholder images with your own info and photos.

### Contact Form

To enable submissions:
- Use [Formspree](https://formspree.io/) or [Getform](https://getform.io/)
- Replace the `<form>` tag in `components/Contact.js` with the action and method from your form provider

Example for Formspree:

```js
<form action="https://formspree.io/f/your-form-id" method="POST">
  ...
</form>
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [Vercel.com](https://vercel.com/), sign up, and import your repo.
3. Vercel auto-detects Next.js and deploys it instantly.

## Folder Structure

```
- components/
    - Hero.js
    - Services.js
    - Gallery.js
    - Contact.js
    - Footer.js
- pages/
    - _app.js
    - index.js
- styles/
    - globals.css
- public/
    (add your images here)
- package.json
- tailwind.config.js
- postcss.config.js
- README.md
```

---

Feel free to update and customize!