import { useContext } from "react";
import { HabitContext } from "../context/HabitContext";
import HabitRow from "./HabitRow";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function HabitTable() {
  const { habits } = useContext(HabitContext);

  if (!habits.length) return <p>No habits added.</p>;

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Habit</th>
          {days.map((day) => (
            <th key={day}>{day}</th>
          ))}
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        {habits.map((habit) => (
          <HabitRow key={habit.id} habit={habit} />
        ))}
      </tbody>
    </table>
  );
}
