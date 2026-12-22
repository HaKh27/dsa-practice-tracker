import { useState } from "react"
function DatePicker({id, start, updateField}){

    const [editMode, setEditMode]=useState(false)
    const formattedStart= start.split("-") // 10-10-2026. Need to rearrange to start with 2026-Month-Date
    const startFormat= `${formattedStart[2]}-${formattedStart[0]}-${formattedStart[1]}`
    const [inputVal, setInputVal]=useState(startFormat)

    
    return (
        <>
        {editMode ?
        <input type="date"
            value= {inputVal}
            onChange={(e)=>{
                setInputVal(e.target.value)
            }}

            onBlur={()=>{updateField("last_reviewed", id, inputVal); setEditMode(false)}}
           
        />:

        <span onClick={()=>setEditMode(true)}>
            {start}
        </span>
        }
        </>
    )

}

export default DatePicker;