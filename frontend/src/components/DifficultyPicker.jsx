import { useState } from "react";
function DifficultyPicker({id,start,updateField}){
    const [editMode, setEditMode]= useState(false)
    const [newValue, setNewValue]= useState(start)
    const difficultyChoices=["Easy","Medium","Hard"]

    return(
        <>
        {editMode ?
        <select 
            onBlur={()=>{updateField("difficulty", id, newValue); setEditMode(false)}}
            value={newValue} onChange={(e) => setNewValue(e.target.value)}>
            {difficultyChoices.map((choice) => (
                <option key={choice} value={choice}>{choice}</option>
            ))}
            

        </select> :
        <span onClick={()=>setEditMode(true)}>
            {start}
        </span> }
        </>
    )
}
export default DifficultyPicker;