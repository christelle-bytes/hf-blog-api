//3//
import { Router } from "express";
import articleRouter from "./articles.routes.js"

const router= Router()

router.get("/health", (req,res)=>res.json({data:{tatus:"ok"}}))
router.use("/article", articleRouter)

export default router;