import { useState } from 'react'
import { useEffect } from 'react'

function FilterProblem({filterProblem}){
    const[open, setOpen]= useState(false)
    const[topic, setTopics]=useState([])
    const [difficulty, setDifficulty]= useState([])
    const [needsReview, setNeedsReview]= useState(false)
    const[distinctTopic,setdistinctTopic]=useState([])
    const difficultyLevels=["Easy","Medium","Hard"]

    useEffect(()=> {
        fetch("/distinct-topic")
        .then(res=>res.json())
        .then(data=>
            setdistinctTopic(data)
        )

    },[])

    useEffect(() => {
        filterProblem(topic, difficulty, needsReview)
    }, [topic,difficulty,needsReview])

    return(
        <>
        <button onClick={()=> setOpen(!open)}>Filter ▼</button>
       
        {open && (
            <>
                <p>Topic</p>
                 {distinctTopic.map((t)=>(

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

                 ))}
            </>
        )}
        

        {open && (
            <>
                <p>Difficulty</p>
                 {difficultyLevels.map((d)=>(

                    <div key= {d}>
                    <input type="checkbox"
                        onChange={(e)=> {
                            if (difficulty.includes(d)){
                                setDifficulty(difficulty.filter((item)=> item!==d))
                            }
                            else{
                                setDifficulty([...difficulty,d]) 
                            } 
                        }}
                
                        checked={difficulty.includes(d)}
            
                    />
                    <label>{d}</label>
                    </div>

                 ))}
            </>
        )}
        

      </>
   
    )


}

export default FilterProblem;