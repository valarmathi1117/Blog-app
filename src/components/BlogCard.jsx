import { Link } from "react-router-dom";

const BlogCard = ({ post, deletePost }) => {
  return (
    <div className="rounded-lg p-4 bg-white dark:bg-gray-800 
                transition-all duration-300 
                hover:scale-[1.03] hover:-translate-y-2 
                hover:shadow-xl dark:hover:shadow-black/40">
      
      <img
        src={`https://picsum.photos/600/400?random=${post.id}`}
        alt={post.title}
        className="w-full h-52 object-cover"
      />

      
      <div className="p-5">
        <h2 className="text-xl font-bold text-gray-800 line-clamp-2">
          {post.title}
        </h2>

        <p className="text-gray-500 mt-3 line-clamp-3">
          {post.body}
        </p>

        <div className="mt-5 flex justify-between items-center">
          <Link
            to={`/post/${post.id}`}
            className="text-indigo-600 font-semibold hover:underline"
          >
            Read More →
          </Link>

          
          <button
            onClick={() => {
              console.log("Deleting:", post.id);
              deletePost(post.id);
            }}
            className="bg-white text-red-800 px-3 py-1 rounded hover:bg-red-300"
          >
            Delete
          </button>

        </div>
      </div>
    </div>
  );
};

export default BlogCard;