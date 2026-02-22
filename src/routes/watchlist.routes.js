import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
} from "../controllers/watchlist.controller.js";

const router = Router();

router.get("/", authMiddleware, getWatchlist);
router.post("/", authMiddleware, addToWatchlist);
router.delete("/", authMiddleware, removeFromWatchlist);

export default router;
