import express from "express"
import type {
    Express,
} from "express"

import routes from "./src/routes/index.ts"

const app: Express = express()

// Middlewares
app.use(express.json())

// Rotas
app.use("/api",routes)

export default app