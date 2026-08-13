import { useState } from "react";

function GiveRide({goBack}){

  const [from,setFrom] = useState("");
  const [to,setTo] = useState("");
  const [time,setTime] = useState("");

  function createRide(){
    alert("Ride Created!");
  }

  return(

    <div className="giveRideContainer">

      <h1 className="heading">Give a Ride</h1>

      <input
      className="inputField"
      placeholder="From"
      value={from}
      onChange={(e)=>setFrom(e.target.value)}
      />

      <input
      className="inputField"
      placeholder="To"
      value={to}
      onChange={(e)=>setTo(e.target.value)}
      />

      <input
      className="inputField"
      type="time"
      value={time}
      onChange={(e)=>setTime(e.target.value)}
      />

      <button className="createRideBtn" onClick={createRide}>
        Create Ride
      </button>

      <button className="backBtn" onClick={goBack}>
        Back
      </button>

    </div>

  )
}

export default GiveRide