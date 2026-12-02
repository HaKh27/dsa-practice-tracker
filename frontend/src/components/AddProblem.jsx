import { useState } from "react"
function AddProblem({refreshProblems}){
    const [name, setName]= useState("")
    const [topic, setTopic]= useState("")
    const [difficulty, setDifficulty]= useState("")

    function submit(e){
        e.preventDefault()
        fetch("/add-problem", {
            method:"POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({name, topic, difficulty})
        })
        .then(res=>res.json())
        .then(data=>{
            setName("");
            setTopic("");
            setDifficulty("")
            refreshProblems()
        })

    }

    return (
        <form onSubmit={submit}>
            <input 
                value={name}
                onChange={(e)=> setName(e.target.value)}
            />
            <input 
                value={topic}
                onChange={(e)=> setTopic(e.target.value)}
            />
            <input 
                value={difficulty}
                onChange={(e)=> setDifficulty(e.target.value)}
            />
            <button type="submit">Add</button>
          

        </form>
    )
}
export default AddProblem;