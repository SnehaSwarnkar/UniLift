import RideCard from "./RideCard";

function RideList({ rides }) {

  return (

    <div className="ridesContainer">

      {rides.length === 0 ? (
        <p className="noRides">No rides available</p>
      ) : (
        rides.map((ride) => (
          <RideCard key={ride.id} ride={ride} />
        ))
      )}

    </div>

  );
}

export default RideList;