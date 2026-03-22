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

  const generateOffset = (idString, isLat) => {
    if (!idString) return 0;
    const charCode = idString.charCodeAt(isLat ? idString.length - 1 : idString.length - 2);
    return ((charCode % 10) - 5) * 0.01;
  };

  return (
    <div style={{ height: '400px', width: '100%', borderRadius: '12px', overflow: 'hidden', border: '2px solid #3b82f6', marginTop: '15px', zIndex: 0 }}>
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
        
        {firs?.map((fir) => {
          const lat = defaultCenter[0] + generateOffset(fir._id, true);
          const lng = defaultCenter[1] + generateOffset(fir._id, false);

          return (
            <Marker key={fir._id} position={[lat, lng]}>
              <Popup>
                <div style={{ fontWeight: 'bold', color: '#1d4ed8' }}>{fir.title}</div>
                <div style={{ fontSize: '14px', marginTop: '4px' }}>
                  Status: <span style={{ fontWeight: 'bold' }}>{fir.status.toUpperCase()}</span>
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