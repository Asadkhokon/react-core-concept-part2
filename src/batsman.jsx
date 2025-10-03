import { useState } from "react"

export default function Batsman(){
    const[runs, setRuns]=useState(0);
    const[sixes,setSixes]=useState(0);
    const handleSingles=()=>{
        const updateRun= runs+1;
        setRuns(updateRun); // to update the state we use

    }
    const handleSixes=()=>{
        const updateRun= runs+6;
        const updateSixes= sixes+1;
        setSixes(updateSixes);
        setRuns(updateRun); // to update the state we use

    }

    return (

         <div>
        <h1>Player: Rohit Sharma</h1>
        <p> Six:{sixes}</p>
        <h3>Score: {runs}</h3>
        <button onClick={handleSingles}> singles</button>
        <button> four</button>
        <button onClick={handleSixes}> six</button>
    </div>
    )
   
   
}