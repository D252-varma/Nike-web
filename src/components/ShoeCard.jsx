const ShoeCard = ({imgURL,changeBigShoeImage,bigShoeImg}) => {
    const handleclick = () => {
        if(bigShoeImg !== imgURL.bigShoe){
            changeBigShoeImage(imgURL.bigShoe)
        }
    }


  return (
    <div className={`border-2 rounded-xl ${bigShoeImg === imgURL.bigShoe ?
     'border-coral-red' :'border-transparent' } cursor-pointer max-sm:flex-1`}
     onClick={handleclick}>
        <div>
            <img
            src={imgURL.thumbail}
            />
        </div>

    </div>
  )
}

export default ShoeCard