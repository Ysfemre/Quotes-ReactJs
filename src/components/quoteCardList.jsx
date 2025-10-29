import { useContext, useEffect, useState } from "react";
import QuoteCard from "./quoteCard";
import { QuotesContext } from "../QuotesContext";

export default function QuoteCardList() {
  const quotes = useContext(QuotesContext);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!quotes || quotes.length === 0) {
      return;
    }

    const timer = setInterval(() => {
      setCurrentIndex((currentIndex) => (currentIndex + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [quotes]);
  const currentQuote = quotes ? quotes[currentIndex] : null;
  return (
    <div className="quote-list-wrapper">
      {currentQuote && (
        <QuoteCard key={currentIndex} quote={currentQuote}></QuoteCard>
      )}
    </div>
  );
}
