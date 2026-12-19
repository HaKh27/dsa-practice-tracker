
import { useState } from "react";
function EditableField({id,start,field,updateField}){
    const [editField, setEditField]= useState(false)
    const [editInput, setEditInput]= useState(start)

    return(
        <>
            {editField ? 
            <input
                value= {editInput}
                onChange={(e)=>{
                    setEditInput(e.target.value)
                }}

                onBlur={()=>{updateField(field, id, editInput); setEditField(false)}}
            />
            : 
            <span onClick={()=> setEditField(true)}>
                {start}
            </span>
        }
        </>
    )

}
export default EditableField;