# GitReplay

Every version of your website. One click away.

## Overview

GitReplay is a Next.js application that allows you to browse GitHub repository commit history and preview websites at any version instantly using a Cloudflare Worker proxy.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Copy `.env.example` to `.env.local` and add your required keys.

3. Run the development server:
```bash
npm run dev
```

## Deploy

- Frontend: Deploy to Vercel.
- Proxy: Deploy the `worker/` directory to Cloudflare Workers.

## Usage Guide

1. Enter a GitHub repository URL into the homepage.
2. Browse through the commit history on the sidebar.
3. Preview statically hosted sites on the right.
4. For framework repositories, GitReplay automatically generates an AI summary of changes.