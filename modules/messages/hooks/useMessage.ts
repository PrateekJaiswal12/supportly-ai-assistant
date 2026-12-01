"use client";

import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { createMessage, deleteMessage, getMessages, updateMessage } from "@/modules/messages/actions";

export function useMessages(conversationId: string | null) {
  return useQuery({
    queryKey: ["messages", conversationId],
    queryFn: () => getMessages(conversationId!),
    enabled: !!conversationId,
  });
}

export function useCreateMessage(conversationId: string | null) {
  const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            conversationId,
            content,
        }: {
            conversationId: string;
            content: string;
        }) => createMessage(conversationId, content),
        onSuccess: (_, { conversationId }) => {
          queryClient.invalidateQueries({ queryKey: ["messages", conversationId] });
          queryClient.invalidateQueries({ queryKey: ["conversations"] });
        }
    });
}

export function useUpdateMessage() {
  const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            messageId,
            content,
        }: {
            messageId: string;
            content: string;
        }) => updateMessage(messageId, content),
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["messages"] });
        }
    });
}

export function useDeleteMessage() {
  const queryClient = useQueryClient(); 

    return useMutation({
        mutationFn: (messageId: string) => deleteMessage(messageId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["messages"] });
        }
    });
}
