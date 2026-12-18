import { ArrowUpRight, BookOpen, CalendarDays, ClipboardCheck, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import ErrorMessage from '../components/ui/ErrorMessage'
import Spinner from '../components/ui/Spinner'
import { useAuth } from '../hooks/useAuth'
import { useJournalEntries } from '../hooks/useJournal'
import { useUpcomingReminders } from '../hooks/useReminders'
import { formatDate, formatReminderType } from '../utils/formatDate'

const actions = [
  { href: '/reminders', title: 'Plan a reminder', copy: 'Set a self-awareness or screening reminder.', icon: CalendarDays, tone: 'border-peach-200 bg-peach-50' },
  { href: '/journal/new', title: 'Write a private note', copy: 'Record a change or question in private.', icon: BookOpen, tone: 'border-lavender-200 bg-lavender-50' },
  { href: '/appointment-prep', title: 'Prepare for a visit', copy: 'Bring your thoughts together for a focused conversation.', icon: ClipboardCheck, tone: 'border-sage-200 bg-sage-50' },
]

export default function Dashboard() {
  const { user } = useAuth()
  const reminders = useUpcomingReminders(30)
  const journal = useJournalEntries({ limit: 3 })

  return (
    <main className="mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
      <section className="rounded-[2rem] border border-surface-200 bg-white p-6 shadow-card sm:p-9" aria-labelledby="dashboard-heading">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="text-sm font-bold tracking-[0.16em] text-brand-800">YOUR DASHBOARD</p>
            <h1 id="dashboard-heading" className="mt-3 max-w-2xl font-display text-4xl font-bold tracking-tight text-surface-950 sm:text-5xl">Good to see you{user?.username ? `, ${user.username}` : ''}.</h1>
            <p className="mt-4 max-w-2xl leading-7 text-surface-700">There’s no perfect way to care for yourself. One small, supported step is enough.</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-sage-200 bg-sage-50 px-3 py-2 text-sm font-semibold text-sage-800"><span className="size-2 rounded-full bg-sage-500" aria-hidden="true" /> Your private space is ready</div>
        </div>
        <div className="mt-7 flex items-center gap-2 border-t border-surface-200 pt-5 text-sm text-surface-600"><ShieldCheck className="size-4 text-sage-700" aria-hidden="true" /> Keep this space for your own notes and care planning.</div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-3" aria-label="Quick actions">
        {actions.map(({ href, title, copy, icon: Icon, tone }) => (
          <Link key={href} className={`group rounded-3xl border p-5 shadow-card motion-safe:transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-float focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-2 ${tone}`} to={href}>
            <div className="flex items-start justify-between gap-4"><Icon className="size-6 text-brand-800" aria-hidden="true" /><ArrowUpRight className="size-5 text-surface-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></div>
            <h2 className="mt-7 text-xl font-bold text-surface-950">{title}</h2><p className="mt-2 text-sm leading-6 text-surface-700">{copy}</p>
          </Link>
        ))}
      </section>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="upcoming-heading"><div className="flex items-center justify-between gap-4"><h2 id="upcoming-heading" className="text-2xl font-bold text-surface-950">Your next check-in</h2><Link className="rounded-lg text-sm font-bold text-brand-800 hover:text-brand-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300" to="/reminders">View all</Link></div><div className="mt-4 space-y-3">{reminders.isLoading && <Spinner label="Loading reminders…" />}{reminders.isError && <ErrorMessage>{reminders.error.message}</ErrorMessage>}{!reminders.isLoading && !reminders.isError && reminders.data?.length === 0 && <Card className="bg-peach-50"><p className="font-bold text-surface-950">Nothing is due soon.</p><p className="mt-1 text-sm text-surface-700">Set a reminder whenever it feels helpful.</p></Card>}{reminders.data?.map((reminder) => <Card key={reminder.id} className="border-brand-100 p-5"><p className="font-bold text-surface-950">{formatReminderType(reminder.type)}</p><p className="mt-1 text-sm text-surface-700">Due {formatDate(reminder.next_due_date)}</p></Card>)}</div></section>
        <section aria-labelledby="journal-heading"><div className="flex items-center justify-between gap-4"><h2 id="journal-heading" className="text-2xl font-bold text-surface-950">Latest journal note</h2><Link className="rounded-lg text-sm font-bold text-brand-800 hover:text-brand-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300" to="/journal">View journal</Link></div><div className="mt-4 space-y-3">{journal.isLoading && <Spinner label="Loading journal…" />}{journal.isError && <ErrorMessage>{journal.error.message}</ErrorMessage>}{!journal.isLoading && !journal.isError && journal.data?.length === 0 && <Card className="bg-lavender-50"><p className="font-bold text-surface-950">Your journal is ready when you are.</p><p className="mt-1 text-sm text-surface-700">A short note can help you remember what to discuss.</p></Card>}{journal.data?.map((entry) => <Card key={entry.id} className="border-lavender-200 p-5"><p className="text-sm font-bold text-brand-800">{formatDate(entry.entry_date)}</p><p className="mt-2 line-clamp-2 text-sm leading-6 text-surface-800">{entry.notes}</p></Card>)}</div></section>
      </div>
    </main>
  )
}
