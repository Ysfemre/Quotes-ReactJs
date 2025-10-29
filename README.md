# 🔄 Rotating Quote Displayer (React)

This project is a simple web application built with React (`Context API` and `Hooks`) that fetches and displays quotes from the [DummyJson API](https://dummyjson.com/). The displayed quote automatically rotates every 6 seconds.

This was developed as a practice project to reinforce core React concepts.

## 🚀 Key Features

* **Dynamic Data:** Quotes are managed globally and consumed via the `Context API`.
* **Automatic Rotation:** Uses `useEffect` and `setInterval` to automatically cycle to the next quote every 6 seconds.
* **Infinite Loop:** When it reaches the end of the list, it wraps back to the beginning using the modulo (`%`) operator.
* **Modular Structure:** Features a clean component structure, using `QuoteCardList` for the list and `QuoteCard` for the individual display.

---

## 🛠️ Technologies Used

* **React (v18+)**
* **React Hooks:**
    * `useContext` (To consume global state)
    * `useState` (To manage the current quote index)
    * `useEffect` (To set up and clean up the interval timer)
* **DummyJson API:** As the external data source for quotes.
* **CSS:** For basic card styling and layout.

---