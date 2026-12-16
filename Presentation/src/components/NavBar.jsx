import { Link } from 'react-router-dom'
import { useState,useEffect } from 'react'
import { fetchCurrentUser, loginUser, logoutUser, signUpUser } from '../services/userApi'
const emptyForm = {
    username: '',
    email: '',
    password: '',
}
export default function NavBar() {
    const [sessionUser, setSessionUser] = useState(null)
    const [isCheckingSession, setIsCheckingSession] = useState(true)
    const [form, setForm] = useState(emptyForm)
    const [mode, setMode] = useState('login')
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
    return (    
        <nav className="border-b border-stone-300 bg-stone-50 dark:border-slate-700 dark:bg-slate-900">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

                <a href="#home" className="text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
                    Rolsa Technologies
                </a>

                <ul className="hidden items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 sm:flex">
                    <li><a className="transition hover:text-slate-900 dark:hover:text-white" href="#home">Home</a></li>
                    <li><a className="transition hover:text-slate-900 dark:hover:text-white" href="#products">Products and services</a></li>
                    <li><a className="transition hover:text-slate-900 dark:hover:text-white" href="#account">Account</a></li>
                </ul>
                {isCheckingSession ? (
                        <p className="text-sm text-slate-500 dark:text-slate-400">Checking session…</p>
                    ) : sessionUser ? (
                        // Signed-in view
                        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                            <div className="min-w-0">
                                <p className="text-sm text-slate-500 dark:text-slate-400">Signed in as</p>
                                <p className="break-all font-semibold text-slate-900 dark:text-white">{sessionUser.label}</p>
                            </div>
                            
                        </div>
                    ) : (

                            <a href="#account" className="rounded-md bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 dark:bg-slate-700 dark:hover:bg-slate-600">
                                Sign in
                            </a>
                    )
                }
            </div>
        </nav>
    )
}