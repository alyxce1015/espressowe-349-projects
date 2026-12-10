# Espressowe

CPSC 349 Final project

Simple credit card manager built with React.

## Group

Alyx Cui Edio
Unice Cho

## Features

- **Dashboard** – total credit limit, current balance, available credit, upcoming payments and spending overview, all calculated from your cards
- **My Cards** – add, edit or remove a card (with form validation), plus a table of each card's limit and usage
- **Transactions** – record a purchase on a card (it can't go over the card's limit), delete one, and filter the list by card
- **Payments** – add payment due dates and mark them as paid (lowers that card's balance) or undo it
- **Card Benefits** – perks for each card
- **Settings** – change your display name (updates the avatar)

Data is kept in React state, so it resets to the demo data when the page is reloaded.

## Running locally

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install      # install React and Vite
npm run dev      # start the dev server, then open the URL it prints
npm run build    # build the production version into dist/
npm run preview  # preview the production build
```

## Project structure

```
index.html          Vite entry page
src/
  main.jsx          starts React
  App.jsx           app state and the functions that change it
  data.js           starting demo data
  utils.js          money/date helpers and totals
  styles.css        all styles
  components/       reusable pieces (sidebar, cards, forms, payment rows)
  views/            one file per sidebar screen
```

### Ai usage

AI in this project is used as a learning aid and used for assisting us in creating better styling and organizing code to prevent spaghetti code. All code is written by us and cleaned up using AI.
