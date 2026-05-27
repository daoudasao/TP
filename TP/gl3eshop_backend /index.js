import express from 'express' 
import cors from 'cors' 
import dotenv from 'dotenv' 
import produitRouter from './routers/ProduitRoutes.js' 
import userRouter from './routers/UserRoutes.js'

dotenv.config() 
 
const app = express() 
 
app.use(cors()); 
app.use(express.json()); 
app.use(produitRouter) 
app.use(userRouter) 

const PORT = process.env.APP_PORT || 8000 
app.listen(PORT, () => { 
  console.log(`Server is running on port ${PORT}`) 
}) 