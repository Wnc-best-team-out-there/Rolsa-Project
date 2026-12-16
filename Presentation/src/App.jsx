import { useEffect, useState } from 'react'
import AccountPanel from './components/AccountPanel.jsx'
import ProductCard from './components/ProductCard.jsx'

const emptyForm = {
    username: '',
    email: '',
    password: '',
}


export  function changeMode(nextMode) {
    setMode(nextMode)
    setForm(emptyForm)
    setError('')
    setMessage('')
}

export  async function syncSessionUser(fallbackName) {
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
export  async function handleSubmit(event) {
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

export async function handleLogout() {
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


export default function App() {
    const [products, setProducts] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [catalogError, setCatalogError] = useState('')

    useEffect(() => {
        fetch('/api/products')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Could not load the catalogue.')
                }
                return response.json()
            })
            .then(setProducts)
            .catch(() => setCatalogError('The catalogue is unavailable right now. Please try again later.'))
            .finally(() => setIsLoading(false))
    }, [])
    const [sessionUser, setSessionUser] = useState(null)
    const [isCheckingSession, setIsCheckingSession] = useState(true)
    const [form, setForm] = useState(emptyForm)
    const [mode, setMode] = useState('login')
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const sessionInfos = [sessionUser,isCheckingSession,form,mode,error,message,isSubmitting]
    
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


    return (
        <>
            <section id="home" className="bg-stone-100 px-6 py-20 dark:bg-slate-950 sm:py-28">
                <div className="mx-auto max-w-6xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-800 dark:text-emerald-300">A brighter way to power home</p>
                    <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
                        Make more of the energy around you.
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                        Explore practical renewable energy products and services for your home, and find the right place to start.
                    </p>
                    <a
                        href="#products"
                        className="mt-8 inline-flex rounded-lg bg-emerald-800 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 dark:bg-emerald-700 dark:hover:bg-emerald-600"
                    >
                        Explore products and services
                    </a>
                </div>
            </section>

            <section id="products" className="scroll-mt-24 px-6 py-16 sm:py-20">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-8 max-w-2xl">
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-800 dark:text-emerald-300">Explore Rolsa</p>
                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Products and services</h2>
                        <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                            Browse home energy solutions and support, with clear information to help you learn more.
                        </p>
                    </div>

                    {isLoading && <p className="text-slate-600 dark:text-slate-300">Loading products and services…</p>}
                    {catalogError && <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-800 dark:bg-red-950 dark:text-red-200">{catalogError}</p>}
                    {!isLoading && !catalogError && (
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {products.map((product) => <ProductCard key={product.id} product={product} />)}
                        </div>
                    )}
                </div>
            </section>

            <AccountPanel sessioninfo={sessionInfos}/>
        </>
    )
}   
