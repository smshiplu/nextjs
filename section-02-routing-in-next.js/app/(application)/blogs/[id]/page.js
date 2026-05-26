import Comments from "@/components/Comments";
import getAllComments from "@/utils/getAllComments";
import getAllPosts from "@/utils/getAllPosts";
import getSinglePost from "@/utils/getSinglePost";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export async function generateMetadata({ params }) {

  // const randomNumber = Math.random();
  // console.log(randomNumber);
  
  // if(randomNumber > 0.5) {
  //   throw new Error('Random number is too high');
  // }

  const {id} = await params;

  const post = await getSinglePost(id);
  return {
    title: post.title.charAt(0).toUpperCase() + post.title.slice(1).toLowerCase(),
    description: post.body
  }
} 

export const dynamicParams = false; // default is true, set to false to disable dynamic params and only generate static pages for the params returned by generateStaticParams()

// SSG - Static Site Generation
export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map(post => (
    {id: post.id.toString()}
  ))
} 

export default async function BlogPage({params}) {
  const { id } = await params;
  const posts = await getAllPosts();
  
  // if id is not a number or if the post with the given id does not exist, return 404 page
  if(!/^\d+$/.test(id)) {
    notFound();
  }

  if(!posts.find(post => post.id.toString() === id)) {
    notFound();
  }

  const post = await getSinglePost(id);
  const postTitle = post.title.charAt(0).toUpperCase() + post.title.slice(1).toLowerCase();

  const commentPromise = getAllComments(id);
  console.log(new Date().toLocaleString());

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">{postTitle}</h1>
      <h2>{new Date().toLocaleString()}</h2>
      <p>{post.body}</p>
      <Suspense fallback={<p>Loading Comments...</p>}>
        <Comments commentPromise={ commentPromise} postTitle={postTitle} />
      </Suspense>
    </div>
  )
}

