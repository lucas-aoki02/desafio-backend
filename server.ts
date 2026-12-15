import dotenv from "dotenv"
import app from "./app"

dotenv.config()

const PORT: number = parseInt(`${process.env.PORT || 3000}`)
app.listen(PORT, () => {
    console.log(`Servidor ouvindo no endereço ${PORT}`)    
})