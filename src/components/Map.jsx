import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useEffect, useState } from "react";
import "../utils/fixLeafletIcon.js";
import truckIcon from "../assets/truck.png";
import useLocation from "../hooks/useLocation.js";
import { getTruckLocation } from "../services/truckApi.js";


const customMarkerIcon = L.icon({
    iconUrl: truckIcon,
    iconSize: [80, 40], // size of the icon
    iconAnchor: [22, 38], // point of the icon which will correspond to marker's location
    popupAnchor: [-3, -38] // point from which the popup should open relative to the iconAnchor
});


const gpsMarkerIcon = L.icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

function Map() {
    const {location, error} = useLocation();
    const [truckposition, setTruckPosition] = useState([14.5764, 121.0851]); // Default position Pasig City
    
    useEffect(() => {
        // Fetch initial truck location
        const fetchTruckLocation = async () => {
            try {
                const truckLocation = await getTruckLocation();
                console.log('Fetched truck location:', truckLocation);
                if (truckLocation && truckLocation.lat && truckLocation.lng) {
                    setTruckPosition([truckLocation.lat, truckLocation.lng]);
                    console.log('Updated truck position:', [truckLocation.lat, truckLocation.lng]);
                }
            } catch (err) {
                console.error('Error fetching truck location:', err);
            }
        };
        
        fetchTruckLocation(); // Fetch immediately on mount
        
        const interval = setInterval(fetchTruckLocation, 30000); // Update every 30 seconds
        return () => clearInterval(interval);
    }, []);
    return (    

        <MapContainer
            center={truckposition}
            zoom={15}
            style = {{ height: "80vh", width: "100%" }}
            >
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <Marker position={truckposition} icon={customMarkerIcon}>
                <Popup>
                    Garbage Truck is here.
                </Popup>
            </Marker>

            {/* My GPS   */}
            {location &&  (
                <Marker position={[location.Latitude, location.Longitude]} icon={gpsMarkerIcon}>
                    <Popup>
                        You are here.
                    </Popup>
                    </Marker>
            )}
            {error && alert(error)}

        </MapContainer>
    );

}
export default Map;