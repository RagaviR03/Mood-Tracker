import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function MoodChart({ moodData }) {
  const labels = Object.keys(moodData);
  const dataValues = Object.values(moodData);

  const data = {
    labels,
    datasets: [
      {
        label: "Mood Count",
        data: dataValues,
      },
    ],
  };

  return (
    <div className="card">
      <h2 className="card-title">Mood Overview 📊</h2>
      <Bar data={data} />
    </div>
  );
}

export default MoodChart;
