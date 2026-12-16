const express = require("express")

const router = express.Router()

let taskList = [{id : 23425231342, done:false, title:"Проверка", description: null,} ]

router.get("/", (req, res) => {
    res.status(200).json(taskList)
})

router.get("/:id", (req, res) => {
    const { id } = req.params

    const task = taskList.find((el) => el.id === Number(id))

    if(!task) return res.status(404).json({ error: "Задача не была найдена"})

    res.status(200).json(task)
})

router.post("/", (req, res) => {
    const {title, description} = req.body

    if (String(title).trim().length < 3) return res.status(401).json({error: "Поле тайтл обязательное, мин. 3"})

    const newTask = {
        id: Date.now(),
        title: title.trim(),
        description: description?.trim() ?? null,
        done: false
    }

    taskList.push(newTask)

    res.status(201).json(newTask)
})

router.delete("/:id", (req, res) => {
    const { id } = req.params

    const task = taskList.find((el) => el.id === Number(id))

    if(!task) return res.status(404).json({ error: "Задача не была найдена"})

    taskList = taskList.filter(el => el.id !== Number(id))
    
    res.status(204).end()
})

router.patch("/:id", (req, res) => {
    const { id: paramId } = req.params

    const taskIndex = taskList.findIndex((el) => el.id === Number(paramId))

    if(taskIndex === -1) return res.status(404).json({ error: "Задача не была найдена"})  

    const {id, ...changes} = req.body

    taskList[taskIndex] = {...taskList[taskIndex], ...changes}

    res.status(200).json(taskList[taskIndex])
})

module.exports = router