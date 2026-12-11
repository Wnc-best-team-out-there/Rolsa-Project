export default function ProductCard({ product }) {
    return (
        <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <span className="mb-4 w-fit rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
                {product.type}
            </span>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{product.name}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-300">{product.description}</p>
            <p className="mt-4 border-t border-stone-200 pt-4 text-sm leading-6 text-slate-600 dark:border-slate-700 dark:text-slate-400">
                {product.details}
            </p>
        </article>
    )
}
