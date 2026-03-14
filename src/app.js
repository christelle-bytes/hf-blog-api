//2//
//dans ce fichier on def notre application ()
import dotenv from "dotenv"
dotenv.config();

import express from 'express'
import { notFound } from './middlewares/notFound.js'
import { errorHandler } from './middlewares/errorHandles.js'
import apiRouter from "./routes/index.js"

const app = express()

app.use(express.json())

app.use("/api", apiRouter)

app.use(notFound)
app.use(errorHandler)

export  default app