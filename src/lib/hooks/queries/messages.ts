'use client';

import { useQuery } from '@tanstack/react-query';

import { type InboxMode, messagesHandler } from '@api/handlers/messages';

export const useIsStaffQuery = (enabled: boolean) =>
  useQuery({ queryKey: ['inbox', 'is-staff'], queryFn: messagesHandler.getIsStaff, enabled });

export const useMessagesQuery = (mode: InboxMode) => useQuery({ queryKey: ['inbox', mode], queryFn: () => messagesHandler[mode].getAll() });
