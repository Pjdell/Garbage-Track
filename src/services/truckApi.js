export async function getTruckLocation() {
    const res = await fetch("https://unlunar-nondissipatedly-carline.ngrok-free.dev/api/truck-location.php", {
        headers: {
            "ngrok-skip-browser-warning": "true"
        }
    });
    return res.json();
}