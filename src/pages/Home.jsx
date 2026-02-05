import { useState } from "react";
import MoodCard from "../components/MoodCard";
import JournalCard from "../components/JournalCard";
import CopingCard from "../components/CopingCard";
import MoodChart from "../components/MoodChart";

function Home() {
  const [moodStats, setMoodStats] = useState({
    Happy: 0,
    Tired: 0,
    Sad: 0,
    Sick: 0,
    Lonely: 0,
    Grateful: 0,
  });

  const handleMoodSave = (date, mood) => {
    setMoodStats((prev) => ({
      ...prev,
      [mood]: prev[mood] + 1,
    }));
  };

  return (
    <div className="app-container">
      <h1 className="app-title">BrightPath 🌱</h1>
      <p className="app-subtitle">You don’t have to walk alone.</p>

      <div className="card-grid">
        <MoodCard onMoodSave={handleMoodSave} />
        <CopingCard />
        <JournalCard />
        <MoodChart moodData={moodStats} />
      </div>

      <footer className="footer">
        If you are in crisis, please contact your local emergency number or a
        mental health hotline immediately.
      </footer>
    </div>
  );
}

export default Home;
