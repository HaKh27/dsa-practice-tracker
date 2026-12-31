import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'
import ProblemList from './components/ProblemList'
import Header from './components/Header'
import AddProblem from './components/AddProblem'
import SearchBar from './components/SearchBar'
import FilterProblem from './components/FilterProblem'


function App() {
  const[problems, setProblems]= useState([])
  const [loading, setLoading]= useState(true)
  const [error, setError]= useState(false)


  function loadProblems(){
    fetch("/get-problems")
        .then(res=>res.json())
        .then(data=> {
          setProblems(data);
          setLoading(false);
        })

        .catch((err)=>{
          setError(true);
          setLoading(false);
        
        });
    
  }

  function searchProblem(searchName){
      fetch(`/search-by-name?partial=${searchName}`)
      .then(res=>res.json())
      .then(data=> {
          setProblems(data);
      })

      .catch((err)=>{
        setError(true);
        setLoading(false);
      
      });
  }

  function filterProblem(topic,difficulty,review){
    const topicQuery= topic.map((t)=>`topics=${t}`).join("&")
    const difficultyQuery= difficulty.map((d)=>`difficulties=${d}`).join("&")
    fetch(`/filter-problems?${topicQuery}&${difficultyQuery}&needs_review=${review}`)
    .then(res=>res.json())
    .then(data=> {
      setProblems(data)
    })

  }

  function updateField(field, id, value){
    fetch("/update-field", {
            method:"PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({field, id, value})
    })
    .then(res=>res.json())
    .then(data=>{
      loadProblems()
    })

  }

  function deleteProblem(id){
    fetch("/delete-problem", {
            method:"DELETE",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({id})
    })
    .then(res=>res.json())
    .then(data=>{
      loadProblems()
    })
  }

  function needsReview(){
    fetch("/get-needs-review")
        .then(res=>res.json())
        .then(data=>
        {
          setProblems(data);
        })
  }
    
  useEffect(()=>{
    loadProblems()
    
},[])

  let content;
  if (loading){
    content= <p>Loading...</p>;
  }else if(error){
    content= <p>something went wrong</p>;
  }
  else{
    content= <ProblemList 
              problems={problems} 
              updateField={updateField}
              deleteProblem={deleteProblem}
              />
  }

  return (
    <>
      <Header onTitleClick={loadProblems}/>
      <AddProblem refreshProblems={loadProblems}/>
      <SearchBar searchProblem={searchProblem}/>
      <FilterProblem filterProblem={filterProblem} />
      <button onClick={needsReview}>Needs review</button>
      <section id="center">
        {content}
      </section>

      <section id="spacer"></section>
    </>
  )
}



export default App
