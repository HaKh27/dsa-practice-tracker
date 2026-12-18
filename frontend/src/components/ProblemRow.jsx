import { useState } from "react";

function ProblemRow({problem, updateField}){
    const [editTopic, setEditTopic]=useState(false)
    const [inputTopic, setInputTopic]= useState(problem.topic)

    return(
        <>
        <span>{problem.name}</span>
        {editTopic ? 
            <input
                value={inputTopic}
                onChange={(e)=>{
                    setInputTopic(e.target.value);
                }}

                onBlur={()=>{updateField("topic", problem.id, inputTopic); setEditTopic(false)}}
              
            /> : 
            <span onClick={()=> setEditTopic(true)}>
                {problem.topic}
            </span>
         }

         
         <span>{problem.difficulty}</span>
         <span>{problem.last_reviewed}</span>
        </>
       
    )

}

export default ProblemRow;