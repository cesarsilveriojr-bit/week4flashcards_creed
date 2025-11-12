# 🎴 Creed Flash Cards

This project is a **beginner-friendly web app** that uses **HTML, CSS, and JavaScript** to display interactive flash cards.  
Each card represents one of the *Creeds* — color-coded philosophies from a fantasy world.  
When you click or press a key, the cards **flip** to reveal their descriptions.

---

## 🧩 Project Overview

The purpose of this project is to practice:
- DOM Manipulation  
- Event Listeners  
- Flexbox Layout  
- Media Queries (for responsive design)  
- Dynamic Content using JavaScript  

This was built for **Week 4: Web APIs & the DOM** of the Codecademy Bootcamp.

---

## 🏗️ Files and Structure

```
week4flashcards_creed/
│
├── index.html      → Main HTML page
├── styles.css      → Page styling
├── script.js       → JavaScript logic for creating and flipping cards
└── assets/         → Folder containing images (Creed emblems + parchment)
```

---

## 💡 How It Works

1. **HTML** provides the structure.  
   The `<main>` section contains an empty container where the cards will be added.

2. **CSS** makes everything look nice.  
   Each card has a parchment background and flips when clicked.  
   The layout adjusts automatically on phones and tablets.

3. **JavaScript** dynamically creates all 7 Creed cards from an array and:
   - Inserts them into the page  
   - Lets you flip each card by **clicking**  
   - Lets you flip all cards at once using **Enter** or **Space**

---

## 🎮 Controls

- **Click a card** → Flips that card  
- **Press Enter or Space** → Flips *all* cards  

---

## 🌄 Assets

- Each Creed has its own colored gem emblem (PNG).  
- The **parchment.png** provides the scroll-like look for every card.  
- You can also set the **library background** by uncommenting these lines in `styles.css`:

```css
/* background-image: url(assets/Library.png);
   background-size: cover;
   background-repeat: no-repeat; */
```

---

## 🧙 Inspiration

> “Beyond gold and throne, the Creeds were sought — etched in stone, veiled in splendor, and sealed by wisdom's cost…”

The design combines scripture-inspired symbolism, medieval fantasy aesthetics, and interactive web design practice.
