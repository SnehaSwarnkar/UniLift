import RideCard from "./RideCard";

function TakeRide({goBack}){

  const rides = [
    {
      id:1,
      driver:"Rahul",
      from:"College",
      to:"City Mall",
      time:"5:30 PM",
      seats:2
    },
    {
      id:2,
      driver:"Ananya",
      from:"Hostel",
      to:"Railway Station",
      time:"6:00 PM",
      seats:1
    }
  ]

  return(

    <div className="takeRidePage">

      <h1 className="pageTitle">Available Rides</h1>

      {rides.map((ride)=>(
        <RideCard key={ride.id} ride={ride}/>
      ))}

      <button className="backBtn" onClick={goBack}>
        Back
      </button>

    </div>

  )
}

export default TakeRide