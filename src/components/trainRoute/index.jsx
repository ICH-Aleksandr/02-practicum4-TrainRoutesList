function TrainRoute({ train }) {
  return (
    <div
      style={{
        border: "2px solid black",
        width: "350px",

        textAlign: "center",
        margin: "5px",
      }}
    >
      <h2>{train.trainName}</h2>
      <h3>
        {train.startStation} - {train.endStation}
      </h3>

      <p>Departure Time: {train.departureTime}</p>
      <p>Arrival Time: {train.arrivalTime}</p>
      <h4>Price: {train.price}$</h4>
    </div>
  );
}
export default TrainRoute;
