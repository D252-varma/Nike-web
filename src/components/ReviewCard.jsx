import { star } from "../assets/icons"

 const ReviewCard = (imgURL,customerName,ratings,feedback) => {
  return (
    <div className="flex justify-center items-center flex-col">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ8GwkViOEunBePpydMn-mpr6mEIaK5MU-7w&s" 
        alt="customer" className="rounded-full object-cover
        width-[1200px] height=[120px]"/>
        <p className="mt-6 max-w-sm text-center info-text">The attention
            to the details and the quality of the product exceed my 
            expectation. highly Recommended!!
        </p>
        <div className="mt-3 flex justify-center items-center g ap-2.5">
            <img src={star} width={24} height={24} className="object-contain
            m-0"/>
            <p className="text-xl font-montserrat text-slate-gray" >(4.5)</p>
            
        </div>
        <h3 className="mt-1 font-palanquin text-3xl text-center font-bold">
            Deepak varma</h3>
    </div>

  )
}

export default ReviewCard