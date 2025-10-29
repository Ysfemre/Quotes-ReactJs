import "../style/Card.css";

export default function QuoteCard({ quote }) {
  return (
    <>
      <div className="notification">
        <div className="notiglow"></div>
        <div className="notiborderglow"></div>
        <div className="notititle">{quote.quote}</div>
        <div className="notibody">{quote.author}</div>
      </div>
    </>
  );
}
