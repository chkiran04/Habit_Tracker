import Habit from "../models/Habit.js";

// ADD HABIT
export const addHabit = async (req, res) => {
  try {
    const habit = new Habit({
      ...req.body,
      userId: req.user._id, // ensure habit stores user
      logs: []
    });

    await habit.save();
    res.status(201).json(habit);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET USER HABITS
export const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(habits);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE HABIT DETAILS
export const updateHabit = async (req, res) => {
  try {
    const updatedHabit = await Habit.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true }
    );
    res.json(updatedHabit);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE HABIT
export const deleteHabit = async (req, res) => {
  try {
    await Habit.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    res.json({ message: "Habit deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// (Optional — can keep or remove)
export const markHabitDone = async (req, res) => {
  res.json({ message: "Deprecated route — now using /track/:id" });
};

// TRACK COMPLETED/SKIPPED
export const trackHabit = async (req, res) => {
  try {
    const { status } = req.body;
    const today = new Date().toISOString().split("T")[0];

    const habit = await Habit.findOne({ _id: req.params.id, userId: req.user._id });
    if (!habit) return res.status(404).json({ error: "Habit not found" });

    // Remove existing entry for today
    habit.logs = habit.logs.filter((log) => log.date !== today);

    // Add new log only if not reset
    if (status !== "none") {
      habit.logs.push({ date: today, status });
    }

    await habit.save();
    res.json(habit);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
