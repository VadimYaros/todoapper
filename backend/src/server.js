import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/todos", async (req, res) => {
  const todos = await prisma.todo.findMany({
    orderBy: {
      id: "desc"
    }
  });

  res.json(todos);
});

app.post("/todos", async (req, res) => {
  const { title } = req.body;

  const todo = await prisma.todo.create({
    data: {
      title
    }
  });

  res.json(todo);
});

app.put("/todos/:id", async (req, res) => {
  const id = Number(req.params.id);

  const todo = await prisma.todo.update({
    where: {
      id
    },
    data: {
      completed: req.body.completed
    }
  });

  res.json(todo);
});

app.delete("/todos/:id", async (req, res) => {
  const id = Number(req.params.id);

  await prisma.todo.delete({
    where: {
      id
    }
  });

  res.json({
    success: true
  });
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
