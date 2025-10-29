import { useEffect, useState } from "react";
import QuoteCard from "./components/quoteCard";
import { QuotesContext } from "./QuotesContext";
import QuoteCardList from "./components/quoteCardList";

function App() {
  const [quotes, setQuotes] = useState([]);

  async function fetchApi() {
    try {
      const request = await fetch("https://dummyjson.com/quotes");
      const results = await request.json();
      setQuotes(results.quotes);
    } catch (error) {
      console.log("Errorrrr", error);
    }
  }
  useEffect(() => {
    fetchApi();
  }, []);

  return (
    <QuotesContext.Provider value={quotes}>
      <QuoteCardList />
    </QuotesContext.Provider>
  );
}

export default App;
