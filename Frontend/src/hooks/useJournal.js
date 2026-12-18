import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createJournalEntry, deleteJournalEntry, getJournalEntries, getJournalEntry, updateJournalEntry } from '../api/journal'
import { useAuth } from './useAuth'

const journalKeys = {
  all: ['journal'],
  list: (userId, params) => [...journalKeys.all, 'list', userId, params],
  detail: (userId, id) => [...journalKeys.all, 'detail', userId, id],
}

export function useJournalEntries(params = { limit: 50 }) {
  const { user } = useAuth()
  const userId = user?.id
  return useQuery({
    queryKey: journalKeys.list(userId, params),
    queryFn: () => getJournalEntries(params),
    enabled: Boolean(userId),
  })
}

export function useInfiniteJournalEntries(pageSize = 50) {
  const { user } = useAuth()
  const userId = user?.id
  return useInfiniteQuery({
    queryKey: [...journalKeys.all, 'infinite', userId, pageSize],
    initialPageParam: 0,
    queryFn: ({ pageParam }) => getJournalEntries({ limit: pageSize, offset: pageParam }),
    getNextPageParam: (lastPage, allPages) => (
      lastPage.length < pageSize ? undefined : allPages.length * pageSize
    ),
    enabled: Boolean(userId),
  })
}

export function useJournalEntry(id) {
  const { user } = useAuth()
  const userId = user?.id
  return useQuery({
    queryKey: journalKeys.detail(userId, id),
    queryFn: () => getJournalEntry(id),
    enabled: Boolean(userId && id),
  })
}

function useJournalMutation(mutationFn) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: journalKeys.all }),
  })
}

export function useCreateJournalEntry() { return useJournalMutation(createJournalEntry) }
export function useUpdateJournalEntry() { return useJournalMutation(({ id, entry }) => updateJournalEntry(id, entry)) }
export function useDeleteJournalEntry() { return useJournalMutation(deleteJournalEntry) }
