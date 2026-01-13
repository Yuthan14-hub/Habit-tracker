import { useContext, useState } from "react";
import { HabitContext } from "../context/HabitContext";

export default function AddHabitForm() {
  const { addHabit } = useContext(HabitContext);
  const [name, setName] = useState("");

  const submit = (e) => {
    e.preventDefault();
    addHabit(name);
    setName("");
  };

  return (
    <form onSubmit={submit}>
      <input
        type="text"
        placeholder="Enter habit"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button>Add Habit</button>
    </form>
  );
}
