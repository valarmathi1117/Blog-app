import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { usePost } from "../hooks/usePost";

const PostDetails = () => {
  const { id } = useParams();

  const { data: post, isLoading, isError } = usePost(id);

  if (isLoading) {
    return <h1 className="text-center mt-10">Loading...</h1>;
  }

  if (isError) {
    return <h1 className="text-center mt-10">Post not found!</h1>;
  }

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-10">
        <Link
          to="/"
          className="text-indigo-600 font-semibold hover:underline"
        >
          ← Back to Home
        </Link>

        <img
          src={`https://picsum.photos/800/400?random=${post.id}`}
          alt={post.title}
          className="w-full h-80 object-cover rounded-xl mt-6"
        />

        <h1 className="text-4xl font-bold mt-8">
          {post.title}
        </h1>

        <p className="text-gray-600 mt-6 leading-8 text-lg">
          {post.body}
        </p>
      </div>
    </>
  );
};

export default PostDetails;