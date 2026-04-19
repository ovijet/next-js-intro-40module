const blogs = [
  {
    id: 1,
    title: "Getting Started with Next.js",
    slug: "getting-started-nextjs",
    author: "John Doe",
    date: "2026-04-15",
    category: "Web Development",
    description:
      "Learn the basics of Next.js and how to build fast React apps.",
    image: "https://i.ibb.co/1.jpg",
  },
  {
    id: 2,
    title: "Understanding React Hooks",
    slug: "understanding-react-hooks",
    author: "Jane Smith",
    date: "2026-04-14",
    category: "React",
    description: "A beginner-friendly guide to useState, useEffect, and more.",
    image: "https://i.ibb.co/2.jpg",
  },
  {
    id: 3,
    title: "Tailwind CSS Tips & Tricks",
    slug: "tailwind-css-tips",
    author: "Alex Roy",
    date: "2026-04-13",
    category: "CSS",
    description: "Boost your styling workflow using Tailwind CSS utilities.",
    image: "https://i.ibb.co/3.jpg",
  },
  {
    id: 4,
    title: "Deploying Apps on Vercel",
    slug: "deploying-on-vercel",
    author: "Emily Clark",
    date: "2026-04-12",
    category: "Deployment",
    description:
      "Step-by-step guide to deploy your Next.js apps بسهولة on Vercel.",
    image: "https://i.ibb.co/4.jpg",
  },
];

const BlogDetails = async ({ params }) => {
  let { blogId } =await params;
  console.log(blogId,'iiiiii');
  let blog=blogs.find(blog=>blog.id===Number(blogId))
  console.log(blog);
  return <div>

    <h2>{blog.title}</h2>
    <h2>{blog.description}</h2>
  </div>;
};

export default BlogDetails;
