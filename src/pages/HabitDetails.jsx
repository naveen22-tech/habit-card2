import { useParams } from "react-router-dom";

export default function HabitDetails() {
  const { id } = useParams();

  // expand: fetch habit details, time series, calendar heatmap, insights
  return (
    <div className="container">
      <h2>Habit Details</h2>
      <p>Habit ID: {id}</p>
      <p>Build this page to show check-ins, streak timeline and insights.</p>
    </div>
  );
}
