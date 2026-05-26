
export default async function SingleUser({ params, searchParams }) {
  const { id } = await params;
  const { ref } = await searchParams;

  console.log(id, ref);
  

  return (
    <div className="p-4 sm:ml-64 mt-4 sm:mt-8">
      <div className="p-4 border  border-zinc-300 dark:border-zinc-800 border-dashed rounded-lg overflow-hidden">
        <h2>Hello User</h2>
      </div>
    </div>
  )
}
