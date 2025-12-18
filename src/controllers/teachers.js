import fileSystem from '../utils/file.system.js'
import filesystem from '../utils/file.system.js'


// GET ALL USERS & GET BY QUERY
const GET_ALL = (req, res)=>{
  const {fullname, age, email, password, phone} = req.query

  let teachers = filesystem.read("teachers")
  let filteredTeachers = teachers

  if(fullname || age || email || password || phone){
    filteredTeachers =filteredTeachers.filter(teacher =>
    (!fullname || teacher.fullname.trim().toLowerCase() === fullname.trim().toLowerCase()) &&
    (!age || Number(teacher.age) === Number(age)) &&
    (!email || teacher.email.trim().toLowerCase() === email.trim().toLowerCase()) &&
    (!password || teacher.password === password) &&
    (!phone || teacher.phone === phone)
    )
  }
  res.status(200).json({
    teacher: filteredTeachers
  });
}


// POST
const POST = (req, res)=>{
  let {fullname, age, email, password, phone} = req.body
  let teachers = filesystem.read('teachers')

  if(!fullname) {
    return res.status(404).send("fullname not found")
  }else if(!age) {
    return res.status(404).send("age not found")
  }else if(!email) {
    return res.status(404).send("email not found")
  }else if(!password) {
    return res.status(404).send("password not found")
  }else if(!phone) {
    return res.status(404).send("phone not found")
  }

  let existsTeacher = teachers.find(t => t.email === email)
  if(existsTeacher) return res.status(409).send('Teachers already exists')

  const newTeacher = {
    id: teachers.length ? teachers[teachers.length -1].id + 1 : 1,
    fullname,
    age,
    email,
    password 
  }

  teachers.push(newTeacher)
  filesystem.write('teachers', teachers)
  
  res.status(200).json({
    New_teacher: newTeacher
  });
}

// GET_ONE
const GET_ONE = (req, res)=>{
  let id = Number(req.params.id)
  let teachers = fileSystem.read("teachers")
  let teacher = teachers.find(t => t.id === id)
  if(!teacher) return res.status(404).send('Teacher not found')
  res.status(200).json({
    message: "Update successfully",
    teacher: teacher
  });
}


// PUT
const PUT = (req, res)=>{
  let id = Number(req.params.id)
  let updateTeacher = req.body
  let teachers = fileSystem.read("teachers")

  let index = teachers.findIndex(t => t.id === id)
  if(index == -1) return res.status(404).send('not found')

  teachers[index] = {...teachers[index], ...updateTeacher}
  
  fileSystem.write("teachers", teachers);

  res.status(200).json({
    message: "Update successfully",
    teacher: teachers[index]
  });
}

const DELETE = (req, res)=>{
  const id = Number(req.params.id)
  let teachers = fileSystem.read("teachers")

  teachers = teachers.filter(t => t.id !== id)
  fileSystem.write("teachers", teachers)
  res.status(200).json({
    message: "Deleted successfully",
  });
}

export default {
  GET_ALL,
  GET_ONE,
  POST,
  PUT,
  DELETE
}
