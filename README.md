# Restaurant Order Panel

A simple restaurant order management application built with React, Bootstrap, and Firebase.

## Live Demo

[View the project](https://restaurant-order-panel-fbee7.web.app/)

## Overview

This project was developed as a single-screen restaurant panel where a user can manage menu items, create an order, complete payment, and view completed orders.

The application is designed to be clean, practical, and easy to use.

## Features

- View menu items
- Add products to an active order
- Increase or decrease product quantity
- See the total amount instantly
- Complete payment
- Add new menu items
- Update product prices
- Delete menu items
- Save completed orders to Firebase
- View completed orders in a popup window
- Keep the active cart after page refresh with localStorage

## Technologies

- React.js
- Bootstrap
- Firebase Firestore
- Firebase Hosting
- Vite

## Project Structure

```bash
src/
  components/
    MenuList.jsx
    MenuManager.jsx
    OrderPanel.jsx
    OrdersModal.jsx
  firebase/
    config.js
  styles/
    app.css
  App.jsx
  main.jsx