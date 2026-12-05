import { useState } from "react";
function SearchBar({searchProblem}){
    const [searchInput,setSearchInput]= useState("")
    return(
        <input
            value={searchInput}
            onChange={(e)=>{
                setSearchInput(e.target.value);
                searchProblem(e.target.value)
            }}
    
        />

    )
}
export default SearchBar;
