import NumberOfLikes from "@/components/NumberOfLikes";
import getAllPosts from "@/utils/getAllPosts";
import Link from "next/link";

export const metadata = {
  title: "Blogs",
  description: "Read our latest blog posts",
};

export default async function Blogs() {
  const posts = await getAllPosts();
  return (
    <div className="mt-8 space-y-4">
      <h1 className="text-4xl font-bold">Welcome to the Blogs Page</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit eius et quod! Assumenda iste obcaecati reprehenderit molestias vero aliquam incidunt nesciunt hic, doloribus tempora saepe architecto sapiente illum magnam maiores!</p>
      <ul className="list-none pl-5 ">
        {posts.map(post => (
          <li className="my-2" key={post.id}>
            <Link href={`/blogs/${post.id}`}>{post.title.charAt(0).toUpperCase() + post.title.slice(1)}</Link>
          </li>
        ))}
      </ul>
      <div className="max-w-xs w-full mx-auto text-xl font-bold mt-8 text-center flex items-center justify-evenly gap-4">
         <NumberOfLikes />
        {/* <Suspense fallback={<div>Loading Comments...</div>}>
          <NumberOfComments />
        </Suspense>
        <Suspense fallback={<div>Loading Views...</div>}>
          <NumberOfViews />
        </Suspense> */}
      </div>
    </div>
  )
}
