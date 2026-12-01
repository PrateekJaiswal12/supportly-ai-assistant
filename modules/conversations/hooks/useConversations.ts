"use client";

import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { getConversations, createConversation, updateConversation, deleteConversation } from "@/modules/conversations/actions";

export function useConversations() {
  return useQuery({
    queryKey: ["conversations"],
    queryFn: getConversations,
  });
}

export function useCreateConversation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (title?: string) => createConversation(title),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    }
  });
}

export function useUpdateConversation() {
  const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ conversationId, title }: { conversationId: string; title: string }) => 
            updateConversation(conversationId, title),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["conversations"] });
        }
    });
}

export function useDeleteConversation() {
  const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (conversationId: string) => deleteConversation(conversationId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["conversations"] });
        }
    });
}