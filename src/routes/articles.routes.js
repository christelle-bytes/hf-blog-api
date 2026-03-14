//4//
import { Router } from "express";

import * as articlesController from "../controllers/articles.controller.js"

const router= Router()

router.post("/", articlesController.create)

router.get("/", articlesController.list)

router.get("/:id", articlesController.getOne)

router.delete("/:id", articlesController.remove)

router.patch("/:id", articlesController.upDate)

export default router;