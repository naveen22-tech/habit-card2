import "../styles/card.css";

export default function HabitCard({ habit, onCheckin }) {
  return (
    <div className="habit-card">
      <div className="habit-header">
        <div>
          <div className="habit-title">{habit.title}</div>
          <div className="habit-category">{habit.category}</div>
        </div>

        <div className="streak-block">
          <div className="streak-number">{habit.currentStreak}🔥</div>
          <div className="habit-category">Streak</div>
        </div>
      </div>

      <div className="habit-footer">
        <button className="check-btn" onClick={() => onCheckin(habit._id)}>
          Check in
        </button>

        <div>
          Best: {habit.bestStreak} · Total: {habit.totalCheckIns}
        </div>
      </div>
    </div>
  );
}
