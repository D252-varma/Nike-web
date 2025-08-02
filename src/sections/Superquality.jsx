import { shoe8 } from "../assets/images"
import Button  from "../components/Button"

const Superquality = () => {
  return (
    <section id="about-Us" className="flex justify-between items-center 
    max-lg:flex-col gap-10 w-full max-container">
      <div className="flex flex-1 flex-col">
          <h2 className="font-palanquin text-4xl captilize font-bold lg:max-w-lg
          text-white-400">
          We Provide you
          <span className="text-coral-red "> Super </span>
          <span className="text-coral-red ">Quality </span>Shoes
          </h2>
        <p className="mt-4 lg:max-w-lg font-montserrat text-white-400 text-lg leading-7">Discover Stylish Nike Arrivals,quality,
        comfort and innovation for your active life,Ensuring premium Quality and styles
        The only footwear company to elevate your experience of Modern Design</p>

        <p className="mt-6 lg:max-w-lg font-montserrat text-white-400 text-lg leading-7">Our dedication to detail and 
          Excellence ensures your satisfaction
        </p>

        <div className="mt-11 ">
        <Button label="View Details"/>
        </div>
      </div>

      <div className="flex-1 flex justify-center items-center">
        <img
        src={shoe8}
        alt="shoe8" width={570} height={522} className="object-contain"/>
      </div>

    </section>
  )
}

export default Superquality