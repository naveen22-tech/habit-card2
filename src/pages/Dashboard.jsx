import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getHabits, checkinHabit } from "../api/habits";
import HabitCard from "../components/HabitCard";
import WeeklyChart from "../components/Weeklychart";

export default function Dashboard() {
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    try {
      const data = await getHabits();
      setHabits(data);
    } catch (err) {
      console.error("Failed to load habits, using mock data", err);
      // fallback mock
      setHabits([
        { _id: "1", title: "Meditate", category: "Wellness", currentStreak: 3, bestStreak: 7, totalCheckIns: 12 },
        { _id: "2", title: "Read 30m", category: "Learning", currentStreak: 1, bestStreak: 5, totalCheckIns: 18 },
      ]);
    }
  };

  const handleCheckin = async (id) => {
    try {
      await checkinHabit(id);
      loadHabits();
    } catch (err) {
      console.error("Checkin failed", err);
      // You can optimistically update UI or show message
      await loadHabits();
    }
  };

  const mockWeeklyData = [
    { day: "Mon", value: 1 },
    { day: "Tue", value: 0 },
    { day: "Wed", value: 1 },
    { day: "Thu", value: 1 },
    { day: "Fri", value: 0 },
    { day: "Sat", value: 1 },
    { day: "Sun", value: 1 },
  ];

  return (
    <div className="container">
      <div className="header">
        <div className="title">Your Habits</div>
        <Link className="nav-btn" to="/new">+ Add Habit</Link>
      </div>

      <WeeklyChart data={mockWeeklyData} />

      <div>
        {habits.map((habit) => (
          <HabitCard key={habit._id} habit={habit} onCheckin={handleCheckin} />
        ))}
      </div>
    </div>
  );
}
