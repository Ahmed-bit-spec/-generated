import React, { useState } from 'react'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface SelectProps{

 onUserSelect: (fieldName : string, fieldValue : string) => void

}

const SelectDuration = ({onUserSelect} : SelectProps) => {

    const [selectedOption, setSelectOption] = useState<string>();
    
  return (
    <div className='mt-7'>
        <h1 className='font-bold text-2xl text-primary'>Duration</h1>
      <p className='text-gray-500'>Select the duration of your video</p>

        <Select onValueChange={(value) =>{
         setSelectOption(value) 
         onUserSelect('duration', value)

        } }>
        <SelectTrigger className="w-full mt-2 p-6 text-lg">
        <SelectValue placeholder="Content Type" />
        </SelectTrigger>
        <SelectContent>

        <SelectItem value='30 second'>30 Seconds</SelectItem>
        <SelectItem value='30 second'>60 Seconds</SelectItem>


      
    </SelectContent>
    </Select>
    </div>
  )
}

export default SelectDuration
