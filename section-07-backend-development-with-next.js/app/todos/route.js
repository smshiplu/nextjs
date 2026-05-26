import { connectDB } from "@/lib/connectDB";
import Todo from "@/models/todoModel";

// This is to read data from file todos.json
// async function readTodos() {
//   const todosJsonString = await readFile("todos.json", "utf-8");
//   const todos = JSON.parse(todosJsonString);
//   return todos;
// }

export async function GET() {
  await connectDB();
  const todos = await Todo.find();

  // const todos = await readTodos();
  return Response.json( todos.map(({ _id: id, text, completed }) => ({ id, text, completed })) );

  // Another type of sending response
  // return new Response(JSON.stringify(todos), {
  //   headers: { "Content-Type": "application/json" },
  // });
}

export async function POST(request) {
  await connectDB();
  const newText = await request.json();
  
  if(newText.trim() === "") {
    return new Response(JSON.stringify({error: "Please enter a todo title!"}), {
      status: 400,
      headers: {
        "content-type": "application/json"
      }
    })
  }
  
  // This format is to save data in todos.json file
  // const newTodo = {
  //   id: crypto.randomUUID(),
  //   text: newText.trim(),
  //   completed: false
  // }

  // const todos = await readTodos(); 
  // todos.push(newTodo);
  // await writeFile("todos.json", JSON.stringify(todos, null, 2));

  const newTodo = {
    text: newText.trim()
  }
  const { _id: id, text, completed } = await Todo.create(newTodo);
  
  return Response.json({ id, text, completed }, {
    status: 201
  });
}
