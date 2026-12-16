const express = require("express")
const taskRouter = require("./routes/tasks")

const app = express()

app.use(express.json())

app.get('/api', (req, res) => {
    res.json({"message": "Service is so goooood"}).status(200)
})

app.use("/api/tasks", taskRouter)

app.use((req, res) => {
    res.json({error: `Маршрут ${req.originalUrl} не найден`}).status(404);
    }) 

module.exports = app 