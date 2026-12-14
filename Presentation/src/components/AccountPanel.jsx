import { useEffect, useState } from 'react'

const emptyForm = {
    name: '',
    email: '',
    phone: '',
    password: '',
}

async function sendRequest(url, method = 'GET', values) {
    const options = { method, headers: {} }
    if (values) {
        options.headers['Content-Type'] = 'application/json'
        options.body = JSON.stringify(values)
    }
    console.log(url)
    console.log(options)

    const response = await fetch(url, options)
    const data = await response.json()
    console.log(data)
    if (!response.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.')
    }
    return data
}

export default function AccountPanel() {
    const [account, setAccount] = useState(null)
    const [form, setForm] = useState(emptyForm)
    const [mode, setMode] = useState('login')
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        let isActive = true
        sendRequest('/api/accounts/me')
            .then((customer) => {
                if (isActive) {
                    setAccount(customer)
                    setForm({ ...emptyForm, ...customer })
                }
            })
            .catch(() => {})
        return () => {
            isActive = false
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

    async function handleSubmit(event) {
        event.preventDefault()
        setError('')
        setMessage('')
        setIsSubmitting(true)

        let url = 'http://localhost:5000/api/accounts/login'
        let method = 'POST'
        let values = { email: form.email, pass: form.password }

        if (account) {
            url = 'http://localhost:5000/api/accounts/me'
            method = 'PATCH'
            values = { name: form.name, email: form.email, phone: form.phone }
        } else if (mode === 'register') {
            url = 'http://localhost:5000/api/accounts/signup'
            values = { user: form.name, email: form.email, pass: form.password }
        }

        try {
            const customer = await sendRequest(url, method, values)
            setAccount(customer)
            setForm({ ...emptyForm, ...customer })
            setMessage(account ? 'Your account details have been updated.' : 'You are signed in.')
        } catch (requestError) {
            setError(requestError.message)
        } finally {
            setIsSubmitting(false)
        }
    }

    async function handleLogout() {
        setError('')
        setMessage('')
        setIsSubmitting(true)
        try {
            await sendRequest('/api/accounts/logout', 'POST')
            setAccount(null)
            setForm(emptyForm)
            setMode('login')
            setMessage('You have been signed out.')
        } catch (requestError) {
            setError(requestError.message)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section id="account" className="scroll-mt-24 bg-stone-100 px-6 py-16 dark:bg-slate-900">
            <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-800 dark:text-emerald-300">Customer account</p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Your energy journey, in one place</h2>
                    <p className="mt-4 max-w-xl leading-7 text-slate-600 dark:text-slate-300">
                        Sign in to view and update your contact details, or create an account to get started.
                    </p>
                </div>

                <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-950 sm:p-8">
                    {account ? (
                        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                            <div className="min-w-0">
                                <p className="text-sm text-slate-500 dark:text-slate-400">Signed in as</p>
                                <p className="break-all font-semibold text-slate-900 dark:text-white">{account.email}</p>
                            </div>
                            <button
                                type="button"
                                onClick={handleLogout}
                                disabled={isSubmitting}
                                className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-stone-100 disabled:opacity-60 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                                Sign out
                            </button>
                        </div>
                    ) : (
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
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {(!account && mode === 'register' || account) && (
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                                Full name
                                <input
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    required
                                    maxLength={100}
                                    value={form.name}
                                    onChange={updateField}
                                    className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                                />
                            </label>
                        )}

                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                            Email address
                            <input
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={form.email}
                                onChange={updateField}
                                className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                            />
                        </label>

                        {account ? (
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                                Phone number
                                <input
                                    name="phone"
                                    type="tel"
                                    autoComplete="tel"
                                    value={form.phone}
                                    onChange={updateField}
                                    className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                                />
                            </label>
                        ) : (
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
                                    className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                                />
                            </label>
                        )}

                        {error && <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-300">{error}</p>}
                        {message && <p role="status" className="text-sm font-medium text-emerald-800 dark:text-emerald-300">{message}</p>}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full rounded-lg bg-emerald-800 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-wait disabled:opacity-60 dark:bg-emerald-700 dark:hover:bg-emerald-600"
                        >
                            {isSubmitting ? 'Please wait…' : account ? 'Save account details' : mode === 'register' ? 'Create account' : 'Sign in'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}
