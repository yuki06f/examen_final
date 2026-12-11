import { useEffect, useState } from "react"
import ProductContainer from "./products/components/ProductContainer"
import CategoriesSection from "./category/components/CategoriesSection"
import type { Product } from "./products/types/Product"
import { getProducts } from "./products/services/products.service"

function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState<boolean>(false)

  useEffect(() => {
    const getData = async () => {
      setLoading(true)
      const response = await getProducts({ page: 1, limit: 8 })
      setLoading(false)
      setProducts(response ? response.data : [])
    }
    getData()
  }, [])

  return (
    <main className="p-4">
      <h1 className="text-3xl font-bold text-center my-4">Catálogo</h1>
      {loading ? (
        <p className="text-center">Cargando productos...</p>
      ) : (
        <ProductContainer title="Productos disponibles" products={products} />
      )}
      <CategoriesSection />
    </main>
  )
}

export default App