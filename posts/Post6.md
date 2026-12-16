---
title: "Understanding Password Hashing and using JWTs"
date: "2026-12-16"
excerpt: " How I learned to use JWTs to secure my user authentications with bcrypt and web tokens"
image: "/authimage.png"
---

This week in WDV463, we learned about password hashing, JSON Web Tokens, and the full authentication flow. It made me think back to a project I did for Portfolio II called Luminary+, a movie website.

For that project, I built signup and login pages, and I actually spent a lot of time styling the forms and making them look clean. But the authentication was never fully set up. It was basically just a front end using local storage for the authentication so it went through regardless. The forms looked like they worked, but nothing was actually hashing passwords or generating tokens.

After this week's lessons, I finally understand what was missing. When a user signs up, their password should never be stored as plain text. It needs to be hashed and salted with something like bcrypt before it gets saved to the database. That way, even if the database is compromised, nobody can read the actual passwords.

The second piece I understand now is how JSON Web Tokens work. After a user logs in, the server sends back a token. The frontend stores that token and sends it with every request to protected routes. This is how the app knows who the user is without having to log them in again on every page. For Luminary+, I did not have any of that. There was no token, no protected routes, and no real session state.
