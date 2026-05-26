
export default async function Comments({ commentPromise, postTitle }) {
  const comments = await commentPromise
  return (
    <div className="mt-4">
      <h2 className="text-xl font-semibold mt-6 mb-4 underline-offset-4 underline">{comments.length} Comments on "{postTitle}"</h2>
      <ul>
        {comments.map(comment => (
          <li key={comment.id} className="border-b py-2">
            <h3 className="font-semibold">{comment.name}</h3>
            <p>{comment.body}</p>
          </li>
        ))}
      </ul>
    </div>

  )
}
