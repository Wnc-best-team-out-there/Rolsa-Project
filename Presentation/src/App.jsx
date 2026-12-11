<<<<<<< HEAD
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  )
=======
import { useEffect, useState } from 'react'
import AccountPanel from './components/AccountPanel.jsx'
import ProductCard from './components/ProductCard.jsx'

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

            <AccountPanel />
        </>
    )
>>>>>>> 593855087d70120020644c9ca205c46f1c9d5edb
}

