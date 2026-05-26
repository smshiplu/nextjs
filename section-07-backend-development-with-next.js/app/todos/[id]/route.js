import { connectDB } from "@/lib/connectDB";
import Todo from "@/models/todoModel";

// This is to read data from file todos.json
// async function readTodos() {
//   const todosJsonString = await readFile("todos.json", "utf-8");
//   const todos = JSON.parse(todosJsonString);
//   return todos;
// }

export async function GET(_, {params}) {
  await connectDB();
  const {id: todoId} = await params;

  const {_id: id, text, completed} = await Todo.findById(todoId)
  const todo = {id, text, completed};
  // This format is to save data in todos.json file
  // const todos = await readTodos();
  // const todo = todos.find((t) => t.id === parseInt(id));


  if (!todo) {
    return new Response(JSON.stringify({ error: "Todo not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }
  return Response.json(todo);
}

export async function PUT(request, { params }) {
  await connectDB();
  const { id: todoId } = await params;
  const updatedData = await request.json();

  const { _id: id, text, completed } = await Todo.findByIdAndUpdate(todoId, updatedData, {
    new: true,
    // runValidators: true
  });
  
  // This format is to save data in todos.json file
  // const todos = await readTodos();
  // const todoIndex = todos.findIndex(todo => todo.id === id);
  // const todo = todos[todoIndex];
  
  // if user want to update ID(in case of todos.json file)
  // if(updatedData.id) {
  //   return new Response(JSON.stringify({error: "Changing ID is not allowed"}), {
  //     status: 403,
  //     headers: {"Content-type": "application/json"}
  //   })
  // }

  // if todo is not exists (in case of todos.json file)
  // if(!todo) {
  //   return new Response(JSON.stringify({error: "Todo not found"}), {
  //     status: 404,
  //     headers: {"Content-type": "application/json"}
  //   })
  // }

  // This format is to save data in todos.json file
  // todos[todoIndex] = updatedTodo;
  // await writeFile("todos.json", JSON.stringify(todos, null, 2));

  
  return Response.json({ id, text, completed });
}

export async function DELETE(_, { params }) {
  await connectDB();
  const {id} = await params;

  await Todo.findByIdAndDelete(id);

  // const todos = await readTodos();

  // const todoIndex = todos.findIndex(todo => todo.id === id);
  // const todo = todos[todoIndex];

  // if(!todo) {
  //   return new Response(JSON.stringify({error: "Todo not found!"}), {
  //     status: 404,
  //     headers: {"content-type": "application/json"}
  //   })
  // }

  // todos.splice(todoIndex, 1);
  // await writeFile("todos.json", JSON.stringify(todos, null, 2))

  return new Response(null, {
    status: 204,
    headers: {"content-type": "application/json"}
  });
}
