This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


Answers:
1. Why do we await params is Next.js 16?
    We use await params because Next.js 16 makes URL parameters asynchronous. It allows us to get the slug before using it in our code.

2. When does loading.tsx show, and when does error.tsx show?
    loading.tsx shows while the page is still loading its content, while error.tsx shows when an error happens while loading or displaying the screen. 

3. Why must error.tsz start with "use client"?
    "use client" is needed because error.tsx uses client-side features. It allows the Try again button to work using the retry function.



Answers:
1. Which of your files are Client Components, and why?
    The files that are client components are favorite-button and projects-search because these files are those that start with "use client" and these are the parts where the user can interact with.

2. Why is your /projects page not a Client Component?
    This page isn't a Client Component because it only reads and shows project data, it doesn't require user interaction

3. How does the list get from the server page to the search box?
    The server page passes the project list to the search box using props, allowing the Client Component to filter the projects.