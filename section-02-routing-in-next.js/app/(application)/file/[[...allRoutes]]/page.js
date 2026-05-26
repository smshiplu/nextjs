export const metadata = {
  title: {
    absolute: "My File"
  },
  description: "This is the file page"
}
export default async function AllRoutes({params}) {
  const { allRoutes } = await params;
  return (
    <div>File: {allRoutes?.join('/')}</div>
  )
}
