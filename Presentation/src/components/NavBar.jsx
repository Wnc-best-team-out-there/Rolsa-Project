import { Link } from 'react-router-dom'

export default function NavBar() {
    return (
        <nav className="border-b border-stone-300 bg-stone-50 dark:border-slate-700 dark:bg-slate-900">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
<<<<<<< HEAD
                <Link to="/" className="text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
                    Rolsa project
                </Link>

                <ul className="hidden items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 sm:flex">
                    <li><Link className="transition hover:text-slate-900 dark:hover:text-white" to="/">Home</Link></li>
                    <li><Link className="transition hover:text-slate-900 dark:hover:text-white" to="/about">About</Link></li>
                    <li><Link className="transition hover:text-slate-900 dark:hover:text-white" to="/contact">Contact</Link></li>
=======
                <a href="#home" className="text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
                    Rolsa Technologies
                </a>

                <ul className="hidden items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 sm:flex">
                    <li><a className="transition hover:text-slate-900 dark:hover:text-white" href="#home">Home</a></li>
                    <li><a className="transition hover:text-slate-900 dark:hover:text-white" href="#products">Products and services</a></li>
                    <li><a className="transition hover:text-slate-900 dark:hover:text-white" href="#account">Account</a></li>
>>>>>>> 593855087d70120020644c9ca205c46f1c9d5edb
                </ul>

                <a href="#account" className="rounded-md bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 dark:bg-slate-700 dark:hover:bg-slate-600">
                    Sign in
                </a>
            </div>
        </nav>
    )
}