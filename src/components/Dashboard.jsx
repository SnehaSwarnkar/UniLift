function Dashboard({onGiveRide,onTakeRide}){

  return(

    <div className="dashboard">

      <h1 className="appTitle">UniLift</h1>

      <p className="subtitle">
        Campus Ride Sharing
      </p>

      <div className="actionContainer">

        <div className="actionCard" onClick={onGiveRide}>
          <div className="icon">🚗</div>
          <h2>Give a Ride</h2>
        </div>

        <div className="actionCard" onClick={onTakeRide}>
          <div className="icon">🪑</div>
          <h2>Take a Ride</h2>
        </div>

      </div>

    </div>

  )
}

export default Dashboard