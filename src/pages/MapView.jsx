import Map from "../components/Map";
import "../styles/MapView.css";
function MapView() {
  return (
    <div>
      <h1 className="title">Map View</h1>
        <p>This is where the map will be displayed.</p>
        <Map /> 
    </div>
  )
}

export default MapView;