import EditableField from "./EditableField";
import DatePicker from "./DatePicker";
function ProblemRow({problem, updateField}){
   

    return(
        <>
        <EditableField id={problem.id} start= {problem["name"]} field={"name"} updateField={updateField}/>
        <EditableField id={problem.id} start={problem["topic"]} field={"topic"} updateField={updateField}/>
        <EditableField id={problem.id} start= {problem["difficulty"]} field={"difficulty"} updateField={updateField}/>
        
        <DatePicker id={problem.id} start={problem["last_reviewed"]} updateField={updateField}/>
        </>
       
    )

}

export default ProblemRow;