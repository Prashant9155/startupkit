import React from "react";
import MainBlog from "./MainBlog";
import SecondaryBlog from "./SecondaryBlog";
import ArticleCard from "./ArticleCard";

const BlogsPage = () => {
  return (
    <div className="md:mt-24 md:mx-28 mx-4 mt-6">
      <MainBlog />
      {/* <ArticleCard /> */}
      <SecondaryBlog />
    </div>
  );
};

export default BlogsPage;
