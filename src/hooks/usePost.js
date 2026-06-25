import { useQuery } from "@tanstack/react-query";
import { fetchPostById } from "../api/postsApi";

export const usePost = (id) => {
  return useQuery({
    queryKey: ["post", id],
    queryFn: () => fetchPostById(id),
  });
};