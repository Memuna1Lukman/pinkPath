import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { completeReminder, createReminder, deleteReminder, getReminders, getUpcomingReminders, updateReminder } from '../api/reminders'
import { useAuth } from './useAuth'

const reminderKeys = {
  all: ['reminders'],
  list: (params) => [...reminderKeys.all, 'list', params],
  upcoming: (days) => [...reminderKeys.all, 'upcoming', days],
}

export function useReminders(params = { active: true }) {
  const { user, isHydrating } = useAuth()
  const userId = user?.id ?? null
  return useQuery({ queryKey: [...reminderKeys.list(params), userId], queryFn: () => getReminders(params), enabled: Boolean(userId) && !isHydrating })
}

export function useUpcomingReminders(days = 30) {
  const { user, isHydrating } = useAuth()
  const userId = user?.id ?? null
  return useQuery({ queryKey: [...reminderKeys.upcoming(days), userId], queryFn: () => getUpcomingReminders({ days, limit: 3, offset: 0 }), enabled: Boolean(userId) && !isHydrating })
}

export function useInfiniteReminders(params = { active: true }, pageSize = 50) {
  const { user, isHydrating } = useAuth()
  const userId = user?.id ?? null
  return useInfiniteQuery({
    queryKey: [...reminderKeys.list(params), 'pages', pageSize, userId],
    enabled: Boolean(userId) && !isHydrating,
    initialPageParam: 0,
    queryFn: ({ pageParam }) => getReminders({ ...params, limit: pageSize, offset: pageParam }),
    getNextPageParam: (lastPage, allPages) => (
      lastPage.length === pageSize ? allPages.length * pageSize : undefined
    ),
  })
}

function useReminderMutation(mutationFn) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: reminderKeys.all }),
  })
}

export function useCreateReminder() { return useReminderMutation(createReminder) }
export function useUpdateReminder() { return useReminderMutation(({ id, update }) => updateReminder(id, update)) }
export function useCompleteReminder() { return useReminderMutation(completeReminder) }
export function useDeleteReminder() { return useReminderMutation(deleteReminder) }
