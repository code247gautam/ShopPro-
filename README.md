# Mini E-Commerce Product Catalog

This project is a simple e-commerce style product listing app built during my Full Stack Web Development internship (Task 5).

The idea was to understand how real shopping websites work — especially things like filtering, searching, sorting, and managing a cart without using a backend.

---

## What this project does

- Shows a list of products in a grid
- Lets you search products by name
- Filter products based on category
- Sort products (price low to high, high to low, etc.)
- Pagination (so all products don’t load at once)
- Add items to cart using LocalStorage
- Update quantity / remove items from cart
- View total price in cart page

---

## Why I built this

Till the previous tasks, I was mostly working on small UI features.  
This task was different — it helped me understand how actual product pages work internally.

It also gave me practice with:
- handling data (JSON)
- writing filtering + sorting logic
- managing UI state
- using LocalStorage in a practical way

---

## Tech used

- HTML
- CSS
- JavaScript (no frameworks)
- LocalStorage

---

## Project structure

```
/project
  ├── index.html
  ├── product.html
  ├── cart.html
  ├── css/
  ├── js/
  ├── data/
  └── assets/
```

---

## How to run

Just open the project using Live Server in VS Code.

Or simply:
- Download / clone the repo
- Open index.html in browser

---

## Features I tried to implement properly

- Clean product UI
- Working filters + search together
- Sorting logic without breaking filters
- Cart persistence (even after refresh)

---

## Things that can be improved

- Add price range filter
- Add wishlist feature
- Add product ratings
- Improve UI design (more polished)
- Connect to real backend API

---

## Sample product data

```json
{
  "id": 1,
  "title": "Smart Headphones",
  "price": 2999,
  "category": "Electronics",
  "image": "img1.png"
}
```

---

## project overview

## Home page


<img width="1763" height="3389" alt="Screenshot_24-4-2026_02131_" src="https://github.com/user-attachments/assets/a1a23013-feaf-417f-a0bb-06ac0cf823c1" />

## Cart


<img width="1763" height="1830" alt="Screenshot_24-4-2026_02215_" src="https://github.com/user-attachments/assets/a2a8cfa5-42ff-4e03-ab64-b5fcb48cb53d" />


