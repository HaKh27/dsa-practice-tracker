export const fakeProblems=[
    {id:1, name:"Two Sum", topic:"Hash Map", difficulty:"Easy", last_reviewed:"10-10-2026"},
    {id:2, name:"Rotting Oranges", topic:"Graph", difficulty:"Hard", last_reviewed:"10-11-2026"},
    {id:3, name:"Dijkstras", topic:"Graph", difficulty:"Medium", last_reviewed:"10-10-2026"},
    {id:4, name:"Quicksort", topic:"Sorting", difficulty:"Easy", last_reviewed:"10-10-2026"},
]   


import ProblemRow from "./ProblemRow";

function ProblemList({problems, updateField, deleteProblem}){
    
    return(
        <ul>
            {problems.map((p)=>
                <ProblemRow 
                    problem={p} 
                    updateField={updateField} 
                    deleteProblem={deleteProblem}
                    key={p.id}>
                </ProblemRow>
            )}
        </ul>
    )
}
export default ProblemList; 