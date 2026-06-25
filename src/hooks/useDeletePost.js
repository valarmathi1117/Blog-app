import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePost } from "../api/postsApi";

export const useDeletePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => deletePost(id),

    onSuccess: (_, id) => {
      queryClient.setQueryData(["posts"], (old = []) => {
        return old.filter((post) => post.id !== id);
      });
    },
  });
};