import React, { useState } from "react";
import BlogContainer from "./BlogContainer";
import Navbar from "./Navbar";
import CreateButton from "./CreateButton";
import { BlogProvider } from "./BlogContext";

function BlogPage() {
  return (
    <div>
      <Navbar />
      <BlogProvider>
        <CreateButton />
        <BlogContainer />
      </BlogProvider>
    </div>
  );
}

export default BlogPage;
