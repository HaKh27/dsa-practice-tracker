import { useState } from 'react'
import { useEffect } from 'react'

function FilterProblem({filterProblem}){
    const[open, setOpen]= useState(false)
    const[topic, setTopics]=useState([])
    const [difficulty, setDifficulty]= useState([])
    const [needsReview, setNeedsReview]= useState(false)
    const[distinctTopic,setdistinctTopic]=useState([])

    useEffect(()=> {
        fetch("/distinct-topic")
        .then(res=>res.json())
        .then(data=>
            setdistinctTopic(data)
        )

    },[])

    return(
        <>
        <button onClick={()=> setOpen(!open)}>Filter ▼</button>

        {(open && (distinctTopic.map((t)=>
            <div key= {t}>
            <input type="checkbox"
                onChange={(e)=> {
                    if (topic.includes(t)){
                        setTopics(topic.filter((item)=> item!==t))
                    }
                    else{
                        setTopics([...topic,t]) 
                    } 
                }}
         
                checked={topic.includes(t)}
             
            />

          
            <label>{t}</label>
            </div>

        )))}
      </>
   
    )


}

export default FilterProblem;