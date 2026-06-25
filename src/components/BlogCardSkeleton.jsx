const BlogCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse"> 
      <div className="w-full h-52 bg-gray-300"></div>
      <div className="p-5">
        <div className="h-6 bg-gray-300 rounded w-3/4 mb-4"></div>

        <div className="h-4 bg-gray-300 rounded mb-2"></div>
        <div className="h-4 bg-gray-300 rounded mb-2"></div>
        <div className="h-4 bg-gray-300 rounded w-2/3"></div>

        <div className="mt-6 h-4 bg-gray-300 rounded w-1/3"></div>
      </div>
    </div>
  );
};

export default BlogCardSkeleton;