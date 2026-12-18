import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Button from '../components/ui/Button'
import ErrorMessage from '../components/ui/ErrorMessage'
import Input from '../components/ui/Input'
import women from '../assets/women.png'

export default function Register() {
  const { isAuthenticated, isHydrating, register } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isHydrating && isAuthenticated) return <Navigate to="/dashboard" replace />

  const handleSubmit = async (event) => {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const password = values.get('password')
    const confirmPassword = values.get('confirmPassword')

    if (password !== confirmPassword) {
      setError('The passwords do not match.')
      return
    }

    setError('')
    setIsSubmitting(true)
    try {
      await register({ username: values.get('username'), email: values.get('email'), password })
      navigate('/onboarding', { replace: true })
    } catch (requestError) {
      setError(requestError.message || 'We could not create your account. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-svh bg-surface-50 px-4 py-5 sm:px-6 lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(28rem,1.1fr)] lg:gap-10 lg:px-10 lg:py-10">
      <aside className="relative hidden min-h-[calc(100svh-5rem)] overflow-hidden rounded-[2rem] bg-surface-950 lg:block">
        <img src={women} alt="" aria-hidden="true" width="629" height="486" decoding="async" className="absolute inset-0 size-full object-cover object-center opacity-90" />
        <div className="absolute inset-0 bg-linear-to-t from-surface-950/90 via-surface-950/25 to-brand-950/20" aria-hidden="true" />
        <div className="relative flex h-full flex-col justify-between p-10 text-white xl:p-14"><Link className="inline-flex w-fit items-center gap-2 font-display text-2xl font-bold" to="/"><span className="grid size-8 place-items-center rounded-xl bg-brand-600 font-sans text-sm">P</span>PinkPath</Link><div className="max-w-md"><p className="text-sm font-bold tracking-[0.18em] text-brand-200">A PRIVATE SPACE, MADE FOR YOU</p><p className="mt-4 font-display text-4xl leading-tight xl:text-5xl">Start gently.</p><p className="mt-5 max-w-sm leading-7 text-white/80">Keep your reminders and reflections close, so you can arrive at care conversations feeling prepared.</p></div></div>
      </aside>
      <section className="mx-auto flex w-full max-w-xl flex-col justify-center py-5 lg:mx-0 lg:max-w-none lg:py-10">
        <div className="rounded-[2rem] border border-surface-200 bg-white p-6 shadow-card sm:p-10">
          <Link className="mb-10 inline-flex items-center gap-2 font-display text-2xl font-bold text-brand-900 lg:hidden" to="/"><span className="grid size-8 place-items-center rounded-xl bg-brand-600 font-sans text-sm text-white">P</span>PinkPath</Link>
          <p className="text-sm font-bold tracking-[0.16em] text-brand-800">MAKE ROOM FOR YOURSELF</p><h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-surface-950 sm:text-5xl">Create your private space.</h1>
          <p className="mt-4 max-w-lg leading-7 text-surface-700">Create a secure home for your reminders, notes, and appointment preparation.</p>
          <form className="mt-9 space-y-5" onSubmit={handleSubmit} noValidate>
            <Input id="username" label="Name" name="username" autoComplete="name" minLength="2" autoFocus required />
            <Input id="email" label="Email address" name="email" type="email" autoComplete="email" required />
            <Input id="password" label="Password" name="password" type="password" autoComplete="new-password" minLength="8" hint="Use at least 8 characters." required />
            <Input id="confirmPassword" label="Confirm password" name="confirmPassword" type="password" autoComplete="new-password" minLength="8" required />
            <ErrorMessage>{error}</ErrorMessage>
            <Button className="w-full" type="submit" isLoading={isSubmitting}>Create account</Button>
          </form>
          <p className="mt-7 text-sm text-surface-700">Already have an account? <Link className="font-bold text-brand-800 hover:text-brand-950" to="/login">Sign in</Link>.</p>
        </div>
        <p className="mt-5 text-center text-xs leading-5 text-surface-600">PinkPath helps you organize information; it does not replace medical advice or diagnosis.</p>
      </section>
    </main>
  )
}
