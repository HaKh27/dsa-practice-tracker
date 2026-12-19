import EditableField from "./EditableField";

function ProblemRow({problem, updateField}){
   

    return(
        <>
        <EditableField id={problem.id} start= {problem["name"]} field={"name"} updateField={updateField}/>
        <EditableField id={problem.id} start={problem["topic"]} field={"topic"} updateField={updateField}/>
        <EditableField id={problem.id} start= {problem["difficulty"]} field={"difficulty"} updateField={updateField}/>
        
        <span>{problem.last_reviewed}</span>
        </>
       
    )

}

export default ProblemRow;