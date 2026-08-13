function RideCard({ride}){

  function joinRide(){
    alert("Ride requested with "+ride.driver);
  }

  return(

    <div className="rideCard">

      <div className="rideHeader">

        <div className="driverAvatar">
          {ride.driver.charAt(0)}
        </div>

        <div>
          <h3>{ride.driver}</h3>
          <p>{ride.time}</p>
        </div>

      </div>

      <div className="route">
        {ride.from} → {ride.to}
      </div>

      <div className="rideFooter">

        <span>Seats: {ride.seats}</span>

        <button className="joinBtn" onClick={joinRide}>
          Join Ride
        </button>

      </div>

    </div>

  )
}

export default RideCard