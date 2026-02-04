import Image from 'next/image'
import React, { useState } from 'react'

interface SelectProps{

 onUserSelect: (fieldName : string, fieldValue : string) => void

}
const SelectStyle = ({onUserSelect}  : SelectProps) => {


    const styleOptions = [

        {

            name: "realistic",
            image: "/image1.png"
        },

           {

            name: "catoon",
            image: "/image2.png"
        },   {

            name: "comic",
            image: "/image.png"
        },   {

            name: "water",
            image: "/image3.jpg"
        },

           {

            name: "historic",
            image: "/image4.jpg"
        },   {

            name: "natural",
            image: "/image5.jpg"
        },
    ];

    const [selectOption, setSelectOption] = useState<string>();


    
  return (
    <div className='mt-7'>
      <h1 className='font-bold text-2xl text-primary'>Style</h1>
      <p className='text-gray-500'>Select your video style</p>
    <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-5 mt-3'>
      {

        styleOptions.map( (item, index) => (

            <div key={index} className={`relative hover:scale-110 transition-all rounded-2xl ${selectOption ==item.name&&'border-4 border-primary'}`}>
            <Image src={item.image} width={100} height={100} alt=''
            className='h-48 object-cover rounded-lg w-full shadow'
            onClick={()=> {setSelectOption(item.name)

            onUserSelect('imageStyle', item.name) }
            }/>

            <h2 className='absolute p-1 bg-black bottom-0 w-full text-white text-center rounded-b-lg'>{item.name}</h2>
            </div>
        ))
      }

      </div>
    </div>
  )
}

export default SelectStyle
