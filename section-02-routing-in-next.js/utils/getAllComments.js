export default async function getAllComments(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);

  if(!res.ok) {
    throw new Error("Failed to fetch comments");
  }
  return res.json();
}