# Ethic Front-End Coding Exercise

## Contacts Search Dial Pad

---

### Introduction

This exercise has been created by Ethic to assess front-end technical fit — we hope you enjoy working through it. Please do not share or distribute as this exercise is confidential.

You are free to use any tools and resources you're comfortable with, including AI assistants. The solution you submit should be yours and represent how you approach building software today.

---

### Overview

The goal of this exercise is to create a **contacts search application** with a dial pad interface that allows users to search contacts by name or number as they input digits — either with their keyboard or by clicking the on-screen dial pad.

- **React** is required. You're free to use Create React App, Vite, Next.js, or any other React-based setup you prefer.
- **Tailwind CSS** should be used for styling. You may also write custom CSS where needed.
- You are welcome to use additional libraries at your discretion.
- Your application will only be assessed in a recent release of **Google Chrome**. Feel free to leverage any feature supported by Chrome.
- Your application will need to load contact data from a JSON file (see **Data** below). How you serve or load that data is up to you. Please provide clear instructions on how to set up and run your project.
- Your application does not need to be fully responsive. You are free to choose a fixed size at your discretion.

---

### Data

- Your application should use **JSON** to provision the contacts data. How you serve or load it (e.g., fetch from a local server, import directly, load from the public folder) is up to you.
- A text file (`assets/contacts.txt`) has been provided containing contact names and corresponding phone numbers. Images for each contact are in `assets/images/`. Use the contact information and images to create your JSON data shaped however you see fit.

---

### Look and Feel

Reference visuals have been included in this package (`visual-1.png`, `visual-2.png`, `visual-3.png`). These serve as a **high-fidelity UX guide** — your implementation should capture the overall layout, structure, and spirit of the design, but does not need to be a pixel-perfect match. Use your best judgment on sizing, spacing, and component choices.

**Design specs:**

- **Gradient background** — use these colors: `#251285`, `#3d5afe`, `#04e7e7`
- **Font** — [Montserrat](https://fonts.google.com/specimen/Montserrat) via Google Fonts
- **Icons** — SVG files for star, pound, and delete are provided in `assets/symbols/` and should be used

---

### Functionality

All contacts should be shown by default.

- **Contact display** — Each contact row should show the contact's image, first name, and phone number.
- **Search toggle** — Contacts should be searchable by **name** or by **number**. The app should default to name search mode on load. Provide a toggle to switch between these modes — you're free to use any toggle/switch implementation you like.
- **Search by name** — When in name mode, dial pad keys 2–9 should map to their corresponding letters, following the standard phone dial pad mapping:

  | Key | Letters |
  |-----|---------|
  | 2   | ABC     |
  | 3   | DEF     |
  | 4   | GHI     |
  | 5   | JKL     |
  | 6   | MNO     |
  | 7   | PQRS    |
  | 8   | TUV     |
  | 9   | WXYZ    |

  For example, entering `862` matches **Tobias** (T=8, O=6, B=2), **Toby** (T=8, O=6, B=2), and **Uncle Mike** (U=8, N=6, C=2). The matching is positional — each digit's letter set is checked against the corresponding character in the contact name, starting from the first letter. Spaces and non-alpha characters should be skipped.

- **Search by number** — When in number mode, the entered digits filter contacts whose phone number contains that sequence.
- **Dial pad keys** — All keys shown in the visuals should be functional, including the star (`*`) and pound (`#`) keys. The delete key next to the number input area should remove the last digit entered.
- **Scrollable list** — The contact list should be scrollable once it exceeds the visible area. The overflow threshold is at your discretion.

---

### Submission

Please deliver your solution as a **Git repository** (zip or link). Include clear setup instructions so we can run your application quickly.

We'll be evaluating:

- **Code quality**
- **Architectural decisions**
- **Attention to detail**
- **CSS proficiency**
- **Functionality** — does it work as described?

Any functionality beyond the requirements above is considered bonus.

Good luck, and have fun with it!
