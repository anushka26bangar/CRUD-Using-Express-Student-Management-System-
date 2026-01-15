import express from "express"
import fs from "fs"

const app = express()
app.use(express.json())

const PORT = 3000

const readData = () => {
  const data = fs.readFileSync("db.json", "utf-8")
  return JSON.parse(data)
}

const writeData = (data) => {
  fs.writeFileSync("db.json", JSON.stringify(data, null, 2))
}

app.get("/students", (req, res) => {
  const students = readData()
  res.json(students)
})

app.post("/students", (req, res) => {
  const students = readData()
  const newStudent = req.body
  students.push(newStudent)
  writeData(students)
  res.json({ message: "Student added successfully" })
})

app.put("/students", (req, res) => {
  const students = readData()
  const { id } = req.body

  let found = false

  const updatedStudents = students.map((student) => {
    if (student.id === id) {
      found = true
      return { ...student, ...req.body }
    }
    return student
  })

  if (!found) {
    return res.json({ message: "Student not found" })
  }

  writeData(updatedStudents)
  res.json({ message: "Student updated successfully" })
})

app.delete("/students/:id", (req, res) => {
  const students = readData()
  const id = Number(req.params.id)

  const filteredStudents = students.filter((student) => student.id !== id)

  if (students.length === filteredStudents.length) {
    return res.json({ message: "Student not found" })
  }

  writeData(filteredStudents)
  res.json({ message: "Student deleted successfully" })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
