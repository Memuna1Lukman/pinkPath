import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { completeReminder, createReminder, deleteReminder, getReminders, getUpcomingReminders, updateReminder } from '../api/reminders'

const reminderKeys = {
  all: ['reminders'],
  list: (params) => [...reminderKeys.all, 'list', params],
  upcoming: (days) => [...reminderKeys.all, 'upcoming', days],
}

export function useReminders(params = { active: true }) {
  return useQuery({ queryKey: reminderKeys.list(params), queryFn: () => getReminders(params) })
}

export function useUpcomingReminders(days = 30) {
  return useQuery({ queryKey: reminderKeys.upcoming(days), queryFn: () => getUpcomingReminders({ days, limit: 3, offset: 0 }) })
}

export function useInfiniteReminders(params = { active: true }, pageSize = 50) {
  return useInfiniteQuery({
    queryKey: [...reminderKeys.list(params), 'pages', pageSize],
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
