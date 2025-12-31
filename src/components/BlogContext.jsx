import { createContext, useState } from "react";

export const BlogContext = createContext();

export function BlogProvider({ children }) {
  const [blogs, setBlogs] = useState([]);

  const addBlog = () => {
    const newBlog = {
      id: Date.now(),
      name: "Sample Blog",
      dateModified: new Date().toLocaleTimeString(),
      content: "This is a sample blog content.",
    };

    setBlogs((prev) => [...prev, newBlog]);
  };

  const updateBlog = (id, updatedContent) => {
    setBlogs((prev) =>
      prev.map((blog) =>
        blog.id === id
          ? {
              ...blog,
              content: updatedContent,
              dateModified: new Date().toLocaleTimeString(),
            }
          : blog
      )
    );
  };

  const deleteBlog = (id) => {
    setBlogs((prev) => prev.filter((blog) => blog.id !== id));
  };

  return (
    <BlogContext.Provider value={{ blogs, addBlog, updateBlog, deleteBlog }}>
      {children}
    </BlogContext.Provider>
  );
}
