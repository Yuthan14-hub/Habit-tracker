import { HabitProvider } from "../context/HabitContext";
import AddHabitForm from "../components/AddHabitForm";
import HabitTable from "../components/HabitTable";

export default function Dashboard() {
  return (
    <HabitProvider>
      <h1>Habit Tracker</h1>
      <AddHabitForm />
      <HabitTable />
    </HabitProvider>
  );
}
