import { products } from "../constants"
import PopularProductsCard from "../components/PopularProductsCard"

const Popularproducts = () => {
  return (
    <section id="Products" className="max-container max-sm:mt-12">
      <div className="flex flex-col justify-start gap-5">
        <h2 className="text-4xl font-palaquin font-bold">Our 
          <span className="text-coral-red"> Popular</span> Products</h2>
        <p className="lg:max-w-lg mt-2 font-montserrat text-slate-grey">Experience top notch Quality with our store,Discover a world of 
          confrot,Design and value </p>
      </div>

      <div className="mt-16 grid
      lg-grid-cols-4 md:grid-cols-4 sm:grid-cols-2 grid-cols-1 sm:gap-4 gap-14">
        {products.map((product) =>(
          <PopularProductsCard key={product.name} {...product} />
        ))}

      </div>

    </section>
  )
}

export default Popularproducts
