import Router from "express";
import type { Router as RouterType } from "express";

const router: RouterType = Router();

router.get("/", (_req, res) => {
    res.send("Hello ,  world!");
});
export default router;
