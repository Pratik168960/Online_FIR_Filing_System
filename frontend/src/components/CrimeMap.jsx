import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for React-Leaflet's default marker icons sometimes disappearing
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function CrimeMap({ firs }) {
  // Center the map (Pune region)
  const defaultCenter = [18.6298, 73.7997]; 

  // PURE FUNCTION: Calculates a consistent offset based on the FIR's unique ID.
  // Because it uses the ID instead of Math.random(), React's strict linter loves it!
  const generateOffset = (idString, isLat) => {
    if (!idString) return 0;
    // Grab a character code from the end of the database ID string
    const charCode = idString.charCodeAt(isLat ? idString.length - 1 : idString.length - 2);
    // Mathematically turn it into a tiny map offset between -0.04 and +0.04
    return ((charCode % 10) - 5) * 0.01;
  };

  return (
    <div className="h-96 w-full rounded-2xl overflow-hidden shadow-md border border-slate-200 mt-8 mb-8 z-0">
      <MapContainer 
        center={defaultCenter} 
        zoom={12} 
        scrollWheelZoom={false} 
        style={{ height: '100%', width: '100%', zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* We map directly over the FIRs. No state or effects needed! */}
        {firs?.map((fir) => {
          const lat = defaultCenter[0] + generateOffset(fir._id, true);
          const lng = defaultCenter[1] + generateOffset(fir._id, false);

          return (
            <Marker key={fir._id} position={[lat, lng]}>
              <Popup>
                <div className="font-bold text-blue-700">{fir.title}</div>
                <div className="text-sm text-slate-600 mt-1">
                  Status: <span className="font-semibold">{fir.status.toUpperCase()}</span>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}

export default CrimeMap;