"use client"
import React, { use, useState } from 'react'
import { Textarea } from "@/components/ui/textarea"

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

const SelectTopic = ({onUserSelect} :SelectProps ) => {
    const [selectedOption, setSelectOption] = useState<string>();
    const options = ["Custom Prompt", "Random AI Story", "Scary Stoy", "Historical Facts", "Bed Time Story", "Motivational", "Fun Facts"];
  return (
    <div>
      <h1 className='font-bold text-2xl text-primary'>Content</h1>
      <p className='text-gray-500'>What is the topic of the video</p>

        <Select onValueChange={(value) =>{
         setSelectOption(value) 
         value!='Custom Prompt'&&onUserSelect('topic', value)

        } }>
        <SelectTrigger className="w-full mt-2 p-6 text-lg">
        <SelectValue placeholder="Content Type" />
        </SelectTrigger>
        <SelectContent>
        {options.map( (item, index) => (

        <SelectItem value={item} key={index}>{item}</SelectItem>

        ))}
      
    </SelectContent>
    </Select>

    {selectedOption == "Custom Prompt" && 
    <Textarea className='mt-4' 
    onChange={(e) => onUserSelect('topic', e.target.value)}
    placeholder='Write prompt on which you want to generate video'/>}
    </div>
  )
}

export default SelectTopic
