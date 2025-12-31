import React, { useContext } from "react";
import { BlogContext } from "./BlogContext";

function CreateButton() {
  const { addBlog } = useContext(BlogContext);
  return (
    <div className=" m-4">
      <button
        className=" bg-blue-300 p-2 border-2 border-black cursor-pointer"
        onClick={addBlog}
      >
        ➕ Add Blog
      </button>
    </div>
  );
}

export default CreateButton;
