import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function NewHabit() {
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // TODO: POST to backend /habits
    alert("Create habit: " + title);
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Create New Habit</h2>

      <form onSubmit={handleSubmit} style={{ marginTop: 12 }}>
        <input
          type="text"
          placeholder="Habit Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            padding: "10px",
            width: "320px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginBottom: "10px",
            display: "block"
          }}
        />

        <button
          style={{
            padding: "8px 20px",
            background: "#4b7bec",
            color: "white",
            border: "none",
            borderRadius: "8px"
          }}
        >
          Create Habit
        </button>
      </form>
    </div>
  );
}
