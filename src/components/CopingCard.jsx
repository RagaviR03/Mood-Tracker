function CopingCard() {
  const handleExplore = () => {
    alert(
      "Take a deep breath 🌬️\nCoping tools will be available in the next version."
    );
  };

  return (
    <div className="card">
      <h2 className="card-title">Coping Tools 💙</h2>
      <p className="card-text">
        Gentle tools to help during difficult moments.
      </p>

      <ul className="coping-list">
        <li>🌬️ Deep breathing exercise</li>
        <li>🧘 5-minute mindfulness</li>
        <li>🪨 Grounding techniques</li>
        <li>✍️ Guided journaling prompts</li>
      </ul>

      <button className="outline-btn" onClick={handleExplore}>
        Explore Tools
      </button>
    </div>
  );
}

export default CopingCard;
