const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let projects = [
  { id: 1, name: "Mint", description: "App Dental" },
  { id: 2, name: "Aurora", description: "App de gestión" }
];
let tasks = [
  { id: 1, title: "Diseñar UI", description: "Maquetar pantallas", projectId: 1, status: "pending" },
  { id: 2, title: "API Auth", description: "Crear endpoints de login", projectId: 2, status: "in progress" }
];
let people = [
  { id: 1, name: "James", email: "j@correo.com", role: "Dev" },
  { id: 2, name: "Ana", email: "a@correo.com", role: "QA" }
];

const findById = (arr, id) => arr.find(item => item.id === id);
const nextId = (arr) => (arr.length ? Math.max(...arr.map(i => i.id)) + 1 : 1);

app.get('/api/v1/projects', (req, res) => {
  res.json(projects);
});

app.get('/api/v1/projects/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const project = findById(projects, id);
  if (!project) return res.status(404).json({ message: "Proyecto no encontrado" });
  res.json(project);
});

app.post('/api/v1/projects', (req, res) => {
  const { name, description } = req.body;
  if (!name) return res.status(400).json({ message: "El campo 'name' es obligatorio" });
  const newProject = { id: nextId(projects), name, description: description || "" };
  projects.push(newProject);
  res.status(201).json({ message: "Proyecto creado", project: newProject });
});

app.put('/api/v1/projects/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const project = findById(projects, id);
  if (!project) return res.status(404).json({ message: "Proyecto no encontrado" });
  const { name, description } = req.body;
  if (name) project.name = name;
  if (description) project.description = description;
  res.json({ message: "Proyecto actualizado", project });
});

app.delete('/api/v1/projects/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = projects.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ message: "Proyecto no encontrado" });
  projects.splice(index, 1);
  res.json({ message: "Proyecto eliminado" });
});

app.get('/api/v1/tasks', (req, res) => {
  res.json(tasks);
});

app.get('/api/v1/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = findById(tasks, id);
  if (!task) return res.status(404).json({ message: "Tarea no encontrada" });
  res.json(task);
});

app.post('/api/v1/tasks', (req, res) => {
  const { title, description, projectId } = req.body;
  if (!title) return res.status(400).json({ message: "El campo 'title' es obligatorio" });
  const newTask = { id: nextId(tasks), title, description: description || "", projectId: projectId || null, status: "pending" };
  tasks.push(newTask);
  res.status(201).json({ message: "Tarea creada", task: newTask });
});

app.put('/api/v1/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = findById(tasks, id);
  if (!task) return res.status(404).json({ message: "Tarea no encontrada" });
  const { title, description, projectId, status } = req.body;
  if (title) task.title = title;
  if (description) task.description = description;
  if (projectId !== undefined) task.projectId = projectId;
  if (status) task.status = status;
  res.json({ message: "Tarea actualizada", task });
});

app.delete('/api/v1/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ message: "Tarea no encontrada" });
  tasks.splice(index, 1);
  res.json({ message: "Tarea eliminada" });
});

app.get('/api/v1/people', (req, res) => {
  res.json(people);
});

app.get('/api/v1/people/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const person = findById(people, id);
  if (!person) return res.status(404).json({ message: "Persona no encontrada" });
  res.json(person);
});

app.post('/api/v1/people', (req, res) => {
  const { name, email, role } = req.body;
  if (!name || !email) return res.status(400).json({ message: "Los campos 'name' y 'email' son obligatorios" });
  const newPerson = { id: nextId(people), name, email, role: role || "" };
  people.push(newPerson);
  res.status(201).json({ message: "Persona creada", person: newPerson });
});

app.put('/api/v1/people/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const person = findById(people, id);
  if (!person) return res.status(404).json({ message: "Persona no encontrada" });
  const { name, email, role } = req.body;
  if (name) person.name = name;
  if (email) person.email = email;
  if (role) person.role = role;
  res.json({ message: "Persona actualizada", person });
});

app.delete('/api/v1/people/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = people.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ message: "Persona no encontrada" });
  people.splice(index, 1);
  res.json({ message: "Persona eliminada" });
});

app.listen(PORT, () => {
  console.log(`Servidor de Yin Yang escuchando en http://localhost:${PORT}`);
});
