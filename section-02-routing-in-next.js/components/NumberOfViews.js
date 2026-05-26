
export default async function NumberOfViews() {
  await new Promise(resolve => setTimeout(resolve, 9000));
  return (
    <div>10k Views</div>
  )
}
