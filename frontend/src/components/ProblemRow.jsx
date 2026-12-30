import EditableField from "./EditableField";
import DatePicker from "./DatePicker";
import DifficultyPicker from "./DifficultyPicker";
function ProblemRow({problem, updateField, deleteProblem}){
    
   

    return(
        <>
        <EditableField id={problem.id} start= {problem["name"]} field={"name"} updateField={updateField}/>
        <EditableField id={problem.id} start={problem["topic"]} field={"topic"} updateField={updateField}/>
        <DifficultyPicker id={problem.id} start={problem["difficulty"]} updateField={updateField}/>
        <DatePicker id={problem.id} start={problem["last_reviewed"]} updateField={updateField}/>
        <button onClick={() => deleteProblem(problem.id)}>Delete</button>
        </>
       
    )

}

export default ProblemRow;