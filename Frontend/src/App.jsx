import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import ProtectedRoute from './routes/ProtectedRoute'
import Spinner from './components/ui/Spinner'

const AppointmentPrep = lazy(() => import('./pages/AppointmentPrep'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Journal = lazy(() => import('./pages/Journal'))
const JournalEntryForm = lazy(() => import('./pages/JournalEntryForm'))
const Landing = lazy(() => import('./pages/Landing'))
const Learn = lazy(() => import('./pages/Learn'))
const Login = lazy(() => import('./pages/Login'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Onboarding = lazy(() => import('./pages/Onboarding'))
const Register = lazy(() => import('./pages/Register'))
const Reminders = lazy(() => import('./pages/Reminders'))
const Settings = lazy(() => import('./pages/Settings'))

function PageLoading() {
  return <main className="grid min-h-svh place-items-center px-6"><Spinner label="Loading page…" /></main>
}

export default function App() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/journal/new" element={<JournalEntryForm />} />
            <Route path="/journal/:entryId/edit" element={<JournalEntryForm />} />
            <Route path="/reminders" element={<Reminders />} />
            <Route path="/appointment-prep" element={<AppointmentPrep />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Route>

        <Route path="/app" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}
