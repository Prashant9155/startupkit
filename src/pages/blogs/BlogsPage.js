import React from "react";
import MainBlog from "./MainBlog";
import SecondaryBlog from "./SecondaryBlog";
import ArticleCard from "./ArticleCard";

const BlogsPage = () => {
  return (
    <div className="mt-24 mx-28">
      <MainBlog />
      {/* <ArticleCard /> */}
      <SecondaryBlog />
    </div>
  );
};

export default BlogsPage;
