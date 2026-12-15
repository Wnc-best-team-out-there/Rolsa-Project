import { useEffect, useState } from 'react'
import { fetchCurrentUser, loginUser, logoutUser, signUpUser } from '../services/userApi'

const emptyForm = {
    username: '',
    email: '',
    password: '',
}

const inputClass = 'mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-600 dark:bg-slate-900 dark:text-white'

export default function AccountPanel() {
    const [sessionUser, setSessionUser] = useState(null)
    const [isCheckingSession, setIsCheckingSession] = useState(true)
    const [form, setForm] = useState(emptyForm)
    const [mode, setMode] = useState('login')
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        let isMounted = true

        async function loadSession() {
            try {
                const me = await fetchCurrentUser()
                if (isMounted && me?.authenticated) {
                    setSessionUser({
                        userId: me.user_id,
                        label: me.username ?? `User #${me.user_id}`,
                    })
                }
            } finally {
                if (isMounted) {
                    setIsCheckingSession(false)
                }
            }
        }

        loadSession()
        return () => {
            isMounted = false
        }
    }, [])

    function updateField(event) {
        setForm({ ...form, [event.target.name]: event.target.value })
    }

    function changeMode(nextMode) {
        setMode(nextMode)
        setForm(emptyForm)
        setError('')
        setMessage('')
    }

    async function syncSessionUser(fallbackName) {
        const me = await fetchCurrentUser()
        if (me?.authenticated) {
            setSessionUser({
                userId: me.user_id,
                label: me.username ?? fallbackName,
            })
        } else {
            setSessionUser({ userId: null, label: fallbackName })
        }
        setForm(emptyForm)
    }

    // Sign in or create an account depending on the selected tab
    async function handleSubmit(event) {
        event.preventDefault()
        setError('')
        setMessage('')
        setIsSubmitting(true)

        const name = form.username.trim()

        try {
            if (mode === 'register') {
                await signUpUser(name, form.email, form.password)
                const loggedIn = await loginUser(name, form.password)
                if (loggedIn) {
                    await syncSessionUser(name)
                    setMessage('Your account has been created and you are signed in.')
                } else {
                    setForm(emptyForm)
                    setMode('login')
                    setMessage('Your account has been created. Please sign in.')
                }
            } else {
                const isValid = await loginUser(name, form.password)
                if (!isValid) {
                    setError('Incorrect username or password.')
                    return
                }
                await syncSessionUser(name)
                setMessage('You are signed in.')
            }
        } catch (requestError) {
            setError(requestError.message)
        } finally {
            setIsSubmitting(false)
        }
    }

    async function handleLogout() {
        setError('')
        try {
            await logoutUser()
        } finally {
            setSessionUser(null)
            setForm(emptyForm)
            setMode('login')
            setMessage('You have been signed out.')
        }
    }

    return (
        <section id="account" className="scroll-mt-24 bg-stone-100 px-6 py-16 dark:bg-slate-900">
            <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-800 dark:text-emerald-300">Customer account</p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Your energy journey, in one place</h2>
                    <p className="mt-4 max-w-xl leading-7 text-slate-600 dark:text-slate-300">
                        Sign in to your account, or create one to get started.
                    </p>
                </div>

                <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-950 sm:p-8">
                    {isCheckingSession ? (
                        <p className="text-sm text-slate-500 dark:text-slate-400">Checking session…</p>
                    ) : sessionUser ? (
                        // Signed-in view
                        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                            <div className="min-w-0">
                                <p className="text-sm text-slate-500 dark:text-slate-400">Signed in as</p>
                                <p className="break-all font-semibold text-slate-900 dark:text-white">{sessionUser.label}</p>
                                {sessionUser.userId != null && (
                                    <p className="text-xs text-slate-500 dark:text-slate-400">ID: {sessionUser.userId}</p>
                                )}
                            </div>
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-stone-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                                Sign out
                            </button>
                        </div>
                    ) : (
                        <>
                            {/* Sign in / Create account tabs */}
                            <div className="mb-6 flex gap-2 border-b border-stone-200 dark:border-slate-700">
                                <button
                                    type="button"
                                    onClick={() => changeMode('login')}
                                    aria-pressed={mode === 'login'}
                                    className={`border-b-2 px-3 py-3 text-sm font-semibold ${mode === 'login' ? 'border-emerald-700 text-emerald-900 dark:text-emerald-300' : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'}`}
                                >
                                    Sign in
                                </button>
                                <button
                                    type="button"
                                    onClick={() => changeMode('register')}
                                    aria-pressed={mode === 'register'}
                                    className={`border-b-2 px-3 py-3 text-sm font-semibold ${mode === 'register' ? 'border-emerald-700 text-emerald-900 dark:text-emerald-300' : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'}`}
                                >
                                    Create account
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                                    Username
                                    <input
                                        name="username"
                                        type="text"
                                        autoComplete="username"
                                        required
                                        maxLength={100}
                                        value={form.username}
                                        onChange={updateField}
                                        className={inputClass}
                                    />
                                </label>

                                {/* Email is only needed when creating an account */}
                                {mode === 'register' && (
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                                        Email address
                                        <input
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            required
                                            value={form.email}
                                            onChange={updateField}
                                            className={inputClass}
                                        />
                                    </label>
                                )}

                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                                    Password
                                    <input
                                        name="password"
                                        type="password"
                                        autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                                        required
                                        minLength={mode === 'register' ? 8 : undefined}
                                        value={form.password}
                                        onChange={updateField}
                                        className={inputClass}
                                    />
                                </label>

                                {error && <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-300">{error}</p>}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full rounded-lg bg-emerald-800 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-wait disabled:opacity-60 dark:bg-emerald-700 dark:hover:bg-emerald-600"
                                >
                                    {isSubmitting ? 'Please wait…' : mode === 'register' ? 'Create account' : 'Sign in'}
                                </button>
                            </form>
                        </>
                    )}

                    {message && <p role="status" className="mt-4 text-sm font-medium text-emerald-800 dark:text-emerald-300">{message}</p>}
                </div>
            </div>
        </section>
    )
}