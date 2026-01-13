import { createContext, useState } from "react";

export const HabitContext = createContext();

export const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState([]);

  const addHabit = (name) => {
    if (!name || habits.length >= 20) return;
    setHabits([
      ...habits,
      {
        id: Date.now(),
        name,
        days: Array(7).fill(false),
      },
    ]);
  };

  const toggleDay = (habitId, dayIndex) => {
    setHabits(
      habits.map((habit) =>
        habit.id === habitId
          ? {
              ...habit,
              days: habit.days.map((d, i) =>
                i === dayIndex ? !d : d
              ),
            }
          : habit
      )
    );
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter((h) => h.id !== id));
  };

  return (
    <HabitContext.Provider
      value={{ habits, addHabit, toggleDay, deleteHabit }}
    >
      {children}
    </HabitContext.Provider>
  );
};
