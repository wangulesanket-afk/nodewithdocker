const express = require("express")
const { addNumbers, subNumbers, mulNumbers, divNumbers } = require("./services/arithmeticOperation")
const PORT = process.env.PORT || 9001
const app = express()

app.use(express.json())

app.get(`/api/GetInfo`, (req, res) => {
    res.json({ message: "This is for testing purpose only." })
})

app.get(`/api/GetArithmeticOperations`, (req, res) => {
    const addValue = addNumbers(1, 2);
    const subValue = subNumbers(3,1);
    const mulValue = mulNumbers(2, 8);
    const divValue = divNumbers(6, 2);
    res.json({
        message: `add ${addValue} - sub ${subValue} - mul ${mulValue} - div ${divValue}`
    })
})

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})