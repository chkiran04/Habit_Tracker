import Streak from "../models/Streak.js";

export const getStreak = async (req, res) => {
  try {
    const streak = await Streak.findOne({ user: req.user._id });
    res.json(streak || { currentStreak: 0 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const tickStreak = async (req, res) => {
  try {
    const today = new Date().toDateString();
    let streak = await Streak.findOne({ user: req.user._id });

    if (!streak) {
      streak = new Streak({ user: req.user._id, currentStreak: 1, lastCompleted: today });
    } else {
      if (streak.lastCompleted !== today) {
        streak.currentStreak += 1;
        streak.lastCompleted = today;
      }
    }

    await streak.save();
    res.json(streak);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
