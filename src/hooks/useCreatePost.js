import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPost } from "../api/postsApi";

export const useCreatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPost,

    onSuccess: (newPost) => {
      queryClient.setQueryData(["posts"], (old = []) => {
        return [
          {
            id: Date.now(),
            ...newPost,
          },
          ...old,
        ];
      });
    },
  });
};