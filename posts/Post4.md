---
title: "Building My First API"
date: "2026-12-07"
excerpt: "My experience building and deploying a full stack Express API and React frontend."
image: "/api-image.png"
---

This week in WDV, I built a full-stack CRUD API. It was a completely different experience from the static we were building before.

THE STACK

- Express handles routing and HTTP requests and responses.
- MongoDB stores the data as JSON-like documents.
- Mongoose adds a schema so every record has the same shape.
- dotenv keeps my database connection string out of the code.
- nodemon restarts the server automatically while I develop.

Once I got the backend working on Port 8000, I connected a React frontend on Port 3000 to fetch the data. Seeing the JSON pop up in my browser console was a huge win.

To finish it off, I deployed the full stack to Heroku. It took a bit of work to get the environment variables set up right, but getting that 200 OK response in Postman made all the debugging worth it.

LESSONS LEARNED

1. Status codes matter. Sending 201 for create, 400 for bad input, and 404 for missing records makes the API much easier to use from React.
2. Typos hide in error paths. A misspelled res.ststus or error.messag won't show up until something actually fails, so test the unhappy paths too.
3. Keep secrets out of Git. Set up .env and .gitignore (with node_modules) first in every new project.
4. Middleware keeps routes small and removes duplicate code.
