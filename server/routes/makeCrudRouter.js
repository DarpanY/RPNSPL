import { Router } from "express";
import { requireAdmin } from "../middleware/auth.js";

/**
 * Builds a standard REST CRUD router for a Mongoose model.
 *
 * Public:  GET /            -> list (active-only unless ?all=true and authed)
 *          GET /:id         -> single item
 * Admin:   POST /           -> create
 *          PUT /:id         -> update
 *          DELETE /:id      -> delete
 *          PATCH /reorder   -> bulk order update [{ id, order }]
 */
export function makeCrudRouter(Model, { defaultSort = { order: 1, createdAt: -1 } } = {}) {
  const router = Router();

  router.get("/", async (req, res) => {
    const filter = req.query.all === "true" ? {} : { active: true };
    const items = await Model.find(filter).sort(defaultSort);
    res.json(items);
  });

  router.get("/:id", async (req, res) => {
    const item = await Model.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Not found." });
    res.json(item);
  });

  router.post("/", requireAdmin, async (req, res) => {
    try {
      const item = await Model.create(req.body);
      res.status(201).json(item);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  });

  router.put("/:id", requireAdmin, async (req, res) => {
    try {
      const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!item) return res.status(404).json({ message: "Not found." });
      res.json(item);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  });

  router.patch("/reorder", requireAdmin, async (req, res) => {
    const { items } = req.body; // [{ id, order }]
    if (!Array.isArray(items)) {
      return res.status(400).json({ message: "items array is required." });
    }
    await Promise.all(
      items.map(({ id, order }) => Model.findByIdAndUpdate(id, { order }))
    );
    res.json({ message: "Order updated." });
  });

  router.delete("/:id", requireAdmin, async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Not found." });
    res.json({ message: "Deleted." });
  });

  return router;
}
