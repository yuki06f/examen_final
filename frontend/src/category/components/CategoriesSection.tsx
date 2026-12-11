import { useEffect, useState } from "react"
import type { Category } from "../types/Category"
import { getCategories } from "../services/categories.service"

export default function CategoriesSection() {
    const [categories, setCategories] = useState<Category[]>([])
    const [page, setPage] = useState<number>(1)
    const [totalPages, setTotalPages] = useState<number>(0)
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)

    const limit = 4

    useEffect(() => {
        const fetchCategories = async () => {
        try {
            setLoading(true)
            setError(null)
            const data = await getCategories(page, limit)
            setCategories(data.categories)
            setTotalPages(data.totalPages)
        } catch {
            setError("Error al cargar las categorías")
        } finally {
            setLoading(false)
        }
        }

        fetchCategories()
    }, [page])

    return (
        <section>
        <h2>Categorías</h2>

        {loading ? (
            <p>Cargando...</p>
        ) : error ? (
            <p>{error}</p>
        ) : categories.length === 0 ? (
            <p>No hay categorías disponibles</p>
        ) : (
            <div>
            <div style={{ display: "flex", gap: "16px" }}>
                {categories.map((category) => (
                <div key={category.id}>
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                </div>
                ))}
            </div>

            {totalPages > 1 && (
                <div>
                <button
                    type="button"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1}
                >
                    Anterior
                </button>
                <span> Página {page} de {totalPages} </span>
                <button
                    type="button"
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page >= totalPages}
                >
                    Siguiente
                </button>
                </div>
            )}
            </div>
        )}
        </section>
    )
}