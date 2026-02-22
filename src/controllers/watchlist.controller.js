import User from "../models/User.js";

export const getWatchlist = async (req, res) => {
  const user = await User.findById(req.userId).select("watchlist");
  res.json({ watchlist: user?.watchlist ?? [] });
};

export const addToWatchlist = async (req, res) => {
  const { movieId } = req.body;

  if (typeof movieId !== "number") {
    return res.status(400).json({ message: "movieId must be a number" });
  }

  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  if (!user.watchlist.includes(movieId)) {
    user.watchlist.push(movieId);
    await user.save();
  }

  res.json({ watchlist: user.watchlist });
};

export const removeFromWatchlist = async (req, res) => {
  const movieId = Number(req.body.movieId);
  if (Number.isNaN(movieId)) {
    return res.status(400).json({ message: "movieId invalid" });
  }

  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.watchlist = user.watchlist.filter((id) => id !== movieId);
  await user.save();

  res.json({ watchlist: user.watchlist });
};
