import React, { useContext } from "react";
import Blog from "./Blog";
import { BlogContext } from "./BlogContext";

function BlogContainer() {
  const { blogs } = useContext(BlogContext);
  return (
    <div className="flex flex-wrap ">
      {blogs.map((blog, index) => (
        <Blog key={blog.id} blog={blog} />
      ))}
    </div>
  );
}

export default BlogContainer;
