'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { type InboxMode, messagesHandler, type ReadChange } from '@api/handlers/messages';

export const useSendMessageMutation = () => useMutation({ mutationFn: messagesHandler.send });

export function useSetReadMutation(mode: InboxMode) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (change: ReadChange) => messagesHandler[mode].setRead(change),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['inbox', mode] }),
  });
}
