const Pagination = ({
  totalPosts,
  postsPerPage,
  currentPage,
  setCurrentPage,
}) => {
  const totalPages = Math.ceil(totalPosts / postsPerPage);

  const goToNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const goToPrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const getPageNumbers = () => {
    let start = Math.max(currentPage - 1, 1);
    let end = Math.min(start + 2, totalPages);

    if (end - start < 2) start = Math.max(end - 2, 1);

    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

 
  const baseBtn =
    "px-3 py-1 border rounded transition";

  const normalBtn =
    "border-gray-400 text-gray-800 dark:border-gray-600 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700";

  const activeBtn =
    "bg-black text-white dark:bg-white dark:text-black";

  const disabledBtn =
    "disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <div className="flex items-center justify-center gap-2 mt-8">

      
      <button
        onClick={goToPrev}
        disabled={currentPage === 1}
        className={`${baseBtn} ${normalBtn} ${disabledBtn}`}
      >
        Prev
      </button>

      
      {getPageNumbers().map((number) => (
        <button
          key={number}
          onClick={() => setCurrentPage(number)}
          className={`${baseBtn} ${
            currentPage === number ? activeBtn : normalBtn
          }`}
        >
          {number}
        </button>
      ))}

      
      <button
        onClick={goToNext}
        disabled={currentPage === totalPages}
        className={`${baseBtn} ${normalBtn} ${disabledBtn}`}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;