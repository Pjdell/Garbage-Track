import { useEffect, useState } from "react";    

function useLocation() {
    const [location, setLocation] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser");
            return;
        }
        //asking browser gps permission
        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    Latitude: position.coords.latitude,
                    Longitude: position.coords.longitude,
                });
            },
                
            (err) => {
                setError(err.message);
            }
        );  
            }, []);    
            return { location, error };



}
export default useLocation;