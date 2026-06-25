import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCreatePost } from "../hooks/useCreatePost";

const CreatePost = () => {
  const navigate = useNavigate();
  const { mutate, isPending } = useCreatePost();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    mutate(
      {
        title,
        body,
        userId: 1,
      },
      {
        onSuccess: () => {
          alert("Post created successfully!");
          navigate("/");
        },
      }
    );
  };

  return (
    <>
      <Navbar  />

      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Create New Post</h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-xl p-6 space-y-4"
        >
          <div>
            <label className="block mb-2 font-medium">Title</label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter post title"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Content</label>

            <textarea
              rows="6"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Write your blog..."
              required
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
          >
            {isPending ? "Publishing..." : "Publish Post"}
          </button>
        </form>
      </div>
    </>
  );
};

export default CreatePost;