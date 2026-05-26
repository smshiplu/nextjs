
export default async function NumberOfComments() {
  await new Promise(resolve => setTimeout(resolve, 6000));
  return (
    <div>500 Comments</div>
  )
}
