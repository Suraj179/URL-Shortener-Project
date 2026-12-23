import express from 'express'
import 'dotenv/config'

const app = express()
const PORT = process.env.PORT ?? 8000

app.use(express.json())

app.get('/', (req,res)=>{
    return res.status(200).json({status:'server is up and running...'})
})

app.listen(PORT, ()=>{console.log(`server is running on port ${PORT}`)} )