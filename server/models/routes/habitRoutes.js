import express from "express";
import Habit from "../models/Habit.js";

const router = express.Router();

router.get("/", async (_, res) => {
  const habits = await Habit.find();
  res.json(habits);
});

router.post("/", async (req, res) => {
  const habit = await Habit.create(req.body);
  res.status(201).json(habit);
});

router.delete("/:id", async (req, res) => {
  await Habit.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
});

export default router;
