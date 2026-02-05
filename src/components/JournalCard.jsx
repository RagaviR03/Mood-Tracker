import { useState } from "react";

function JournalCard() {
  const [entry, setEntry] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSaveEntry = () => {
    if (entry.trim() === "") {
      alert("Journal entry cannot be empty ✍️");
      return;
    }
    setSaved(true);
    setEntry("");
  };

  return (
    <div className="card">
      <h2 className="card-title">Private Journal 📔</h2>
      <p className="card-text">
        Write freely. This space is just for you.
      </p>

      <textarea
        className="textarea"
        placeholder="Start writing here..."
        value={entry}
        onChange={(e) => setEntry(e.target.value)}
      />

      <button className="secondary-btn" onClick={handleSaveEntry}>
        Save Entry
      </button>

      {saved && (
        <p style={{ color: "green", marginTop: "10px" }}>
          Journal entry saved 💙
        </p>
      )}
    </div>
  );
}

export default JournalCard;
