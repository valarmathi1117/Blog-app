import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import BlogCard from "../components/BlogCard";
import { usePosts } from "../hooks/usePosts";
import { useDeletePost } from "../hooks/useDeletePost";
import BlogCardSkeleton from "../components/BlogCardSkeleton";
import Pagination from "../components/Pagination";
import { useState, useEffect } from "react";

const Home = () => {
  const { data: posts, isLoading, isError } = usePosts();
  const { mutate: deletePost } = useDeletePost();

  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 6;

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") setDarkMode(true);
  }, []);

  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);


  const filteredPosts = posts?.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );


  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;

  const currentPosts = filteredPosts?.slice(
    indexOfFirstPost,
    indexOfLastPost
  );


  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  return (
    <div
      className={
        darkMode
          ? "bg-gray-900 min-h-screen"
          : "bg-gray-50 min-h-screen"
      }
    >
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />

      <Hero search={search} setSearch={setSearch} />

      {isLoading && (
        <div className="max-w-6xl mt-6 mx-auto px-6 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <BlogCardSkeleton key={i} />
            ))}
          </div>
        </div>
      )}

      {isError && (
        <div className="text-center mt-20">
          <h2 className="text-2xl font-bold text-red-600">
            Failed to load posts
          </h2>
        </div>
      )}

      {!isLoading && !isError && (
        <div className="max-w-6xl mx-auto px-6 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentPosts?.map((post) => (
              <BlogCard
                key={post.id}
                post={post}
                deletePost={deletePost}
              />
            ))}
          </div>


          <Pagination
            totalPosts={filteredPosts?.length || 0}
            postsPerPage={postsPerPage}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </div>
      )}
    </div>
  );
};

export default Home;