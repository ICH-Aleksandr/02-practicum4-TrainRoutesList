import TrainRoute from "../trainRoute";

function TrainRoutesList({ routesData }) {
  return (
    <div>
      {routesData.map((train) => {
        return <TrainRoute key={train.id} train={train} />;
      })}
    </div>
  );
}

export default TrainRoutesList;
