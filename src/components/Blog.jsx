import React, { useContext, useEffect, useRef, useState } from "react";
import { BlogContext } from "./BlogContext";

function Blog({ blog }) {
  const { updateBlog, deleteBlog } = useContext(BlogContext);

  const [isUpdating, setIsUpdating] = useState(false);
  const [content, setContent] = useState(blog.content);

  const textareaRef = useRef(null);

  const handleUpdate = () => {
    if (isUpdating) {
      updateBlog(blog.id, content);
      setIsUpdating(false);
    } else {
      setIsUpdating(true);
    }
  };

  // 👇 Auto focus when Update is clicked
  useEffect(() => {
    if (isUpdating && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isUpdating]);

  return (
    <div className="border p-2  m-4 flex flex-col justify-between w-80 h-60">
      <div className="flex justify-between h-10">
        <div className="text-[13px] font-bold">{blog.name}</div>
        <div className="text-[13px] font-bold">
          Date Modified: {blog.dateModified}
        </div>
      </div>

      {isUpdating ? (
        <textarea
          className="border p-2 h-32"
          value={content}
          ref={textareaRef}
          onChange={(e) => setContent(e.target.value)}
        />
      ) : (
        <div className="border p-2 h-32 overflow-y-auto">{blog.content}</div>
      )}

      <div className="flex items-center justify-between h-10 p-2">
        <button className="border-[1px] border-black bg-blue-300  cursor-pointer">
          View
        </button>
        <button
          className="border-[1px] border-black bg-blue-300  cursor-pointer"
          onClick={handleUpdate}
        >
          {isUpdating ? "Save" : "Update"}
        </button>
        <button
          className="border-[1px] border-black bg-blue-300  cursor-pointer"
          onClick={() => deleteBlog(blog.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default Blog;
