import fileSystem from "../utils/file.system.js";
import filesystem from "../utils/file.system.js";

// GET ALL STUDENTS & GET BY QUERY
const GET_ALL = (req, res) => {
  const { fullname, age, email, password, phone } = req.query;

  let students = filesystem.read("students");
  let filteredStudents = students;

  if (fullname || age || email || password || phone) {
    filteredStudents = filteredStudents.filter(
      (s) =>
        (!fullname ||
          s.fullname.trim().toLowerCase() === fullname.trim().toLowerCase()) &&
        (!age || Number(s.age) === Number(age)) &&
        (!email ||
          s.email.trim().toLowerCase() === email.trim().toLowerCase()) &&
        (!password || s.password === password) &&
        (!phone || s.phone === phone)
    );
  }
  res.status(200).json({
    student: filteredStudents,
  });
};

// POST
const POST = (req, res) => {
  let { fullname, age, email, password, phone } = req.body;
  let students = filesystem.read("students");

  if (!fullname) {
    return res.status(404).send("fullname not found");
  } else if (!age) {
    return res.status(404).send("age not found");
  } else if (!email) {
    return res.status(404).send("email not found");
  } else if (!password) {
    return res.status(404).send("password not found");
  } else if (!phone) {
    return res.status(404).send("phone not found");
  }

  let existStudent = students.find((s) => s.email === email);
  if (existStudent) return res.status(409).send("Student already exists");

  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    fullname,
    age,
    email,
    password,
  };

  students.push(newStudent);
  filesystem.write("students", students);

  res.status(200).json({
    New_Student: newStudent,
  });
};

// GET_ONE
const GET_ONE = (req, res) => {
  let id = Number(req.params.id);
  let students = fileSystem.read("students");
  let student = students.find((t) => t.id === id);
  if (!student) return res.status(404).send("student is not found");
  res.status(200).json({
    message: "Update successfully",
    student: student,
  });
};

// PUT
const PUT = (req, res) => {
  let id = Number(req.params.id);
  let updateStudent = req.body;
  let students = fileSystem.read("students");

  let index = students.findIndex((t) => t.id === id);
  if (index == -1) return res.status(404).send("not found");

  students[index] = { ...students[index], ...updateStudent };

  fileSystem.write("students", students);

  res.status(200).json({
    message: "Update successfully",
    teacher: students[index],
  });
};


const DELETE = (req, res) => {
  const id = Number(req.params.id);
  let students = fileSystem.read("students");

  students = students.filter((t) => t.id !== id);
  fileSystem.write("students", students);
  res.status(200).json({
    message: "Deleted successfully",
  });
};


export default {
  GET_ALL,
  GET_ONE,
  POST,
  PUT,
  DELETE,
};
