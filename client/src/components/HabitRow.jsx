import { useContext } from "react";
import { HabitContext } from "../context/HabitContext";

export default function HabitRow({ habit }) {
  const { toggleDay, deleteHabit } = useContext(HabitContext);

  return (
    <tr>
      <td>{habit.name}</td>
      {habit.days.map((done, i) => (
        <td key={i}>
          <input
            type="checkbox"
            checked={done}
            onChange={() => toggleDay(habit.id, i)}
          />
        </td>
      ))}
      <td>
        <button onClick={() => deleteHabit(habit.id)}>❌</button>
      </td>
    </tr>
  );
}
