import { useState, useEffect } from "react";

const moods = [
  { label: "Happy", emoji: "😊" },
  { label: "Tired", emoji: "😴" },
  { label: "Sad", emoji: "😢" },
  { label: "Sick", emoji: "🤒" },
  { label: "Lonely", emoji: "😔" },
  { label: "Grateful", emoji: "🙏" },
];

function MoodCard({ onMoodSave }) {
  const [selectedMood, setSelectedMood] = useState("");
  const [date, setDate] = useState("");

  const saveMood = () => {
    if (!selectedMood || !date) {
      alert("Please select a date and mood 💙");
      return;
    }

    onMoodSave(date, selectedMood);
    alert("Mood saved successfully 🌱");
    setSelectedMood("");
  };

  return (
    <div className="card">
      <h2 className="card-title">Daily Mood Calendar 🗓️</h2>

      <input
        type="date"
        className="input"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <div className="mood-grid">
        {moods.map((mood) => (
          <button
            key={mood.label}
            className={`mood-btn ${
              selectedMood === mood.label ? "active" : ""
            }`}
            onClick={() => setSelectedMood(mood.label)}
          >
            {mood.emoji}
            <span>{mood.label}</span>
          </button>
        ))}
      </div>

      <button className="primary-btn" onClick={saveMood}>
        Save Mood
      </button>
    </div>
  );
}

export default MoodCard;
