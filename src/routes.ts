import express from "express";
import { cancelOrder } from "./cancel";
import { payments } from "./payments-client";
import { findOrder } from "./orders";

export const router = express.Router();

// POST /orders/:id/cancel: the buyer cancels an order from their account page.
router.post("/orders/:id/cancel", async (req, res) => {
  const order = await findOrder(req.params.id);
  res.json(await cancelOrder(order, payments));
});
