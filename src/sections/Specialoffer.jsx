import { arrowRight } from "../assets/icons"
import { offer } from "../assets/images"
import Button from "../components/Button"

const Specialoffer = () => {
  return (
    <section className="flex justify-wrap items-center max-xl:flex-col-reverse
    gap-10 max-container">
      <div className="flex-1">
        <img src={offer} width={773} height={687} className="object-contain 
         w-full"/>
      </div>
      <div className="flex flex-1 flex-col">
          <h2 className="font-palanquin text-4xl captilize font-bold lg:max-w-lg">
          <span className="text-coral-red "> Special </span> Offer
          </h2>
        <p className="mt-4 lg:max-w-lg info-text">Discover Stylish Nike Arrivals,quality,
        comfort and innovation for your active life,Ensuring premium Quality and styles
        The only footwear company to elevate your experience of Modern Design</p>

        <p className="mt-6 lg:max-w-lg info-text">Embark on a shopping journey that
          redefines your experince with unbeatable Deals.From premier selction to 
          incredible savings 
        </p>

        <div className="mt-11 flex flex-wrap gap-4">
        <Button label="Shop Now" iconURL={arrowRight}/>
        
        </div>
      </div>

    </section>
  )
}

export default Specialoffer