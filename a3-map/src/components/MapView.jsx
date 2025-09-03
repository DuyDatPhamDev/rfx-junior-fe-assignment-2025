import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useSelector, useDispatch } from "react-redux";
import { highlightLocation, selectLocation } from "../store/locationsSlice";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const createColoredIcon = (color) =>
  L.divIcon({
    className: "",
    html: `
      <svg xmlns="http://www.w3.org/2000/svg" width="25" height="41" viewBox="0 0 25 41">
        <path fill="${color}" stroke="black" stroke-width="2"
          d="M12.5 0C5.6 0 0 5.6 0 12.5c0 10.4 12.5 28.5 12.5 28.5S25 22.9 25 12.5C25 5.6 19.4 0 12.5 0z"/>
      </svg>
    `,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  });

function FlyToSelected({ location }) {
  const map = useMap();
  if (location) {
    map.flyTo([location.location.lat, location.location.lng], 10);
  }
  return null;
}

export default function MapView() {
  const { filtered, selected, highlightedId } = useSelector(
    (state) => state.locations
  );
  const dispatch = useDispatch();

  return (
    <MapContainer
      center={[21.0278, 105.8342]}
      zoom={8}
      className="h-full w-full rounded shadow"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OSM</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {filtered.map((loc) => (
        <Marker
          key={loc.id}
          position={[loc.location.lat, loc.location.lng]}
          icon={
            highlightedId === loc.id
              ? createColoredIcon("red")
              : createColoredIcon("blue")
          }
          eventHandlers={{
            click: () => {
              dispatch(selectLocation(loc));
              dispatch(highlightLocation(loc.id));
            },
          }}
        >
          <Popup>
            <b>{loc.name}</b>
            <br />
            {loc.description}
            <br />⭐ {loc.rating}
          </Popup>
        </Marker>
      ))}

      {selected && <FlyToSelected location={selected} />}
    </MapContainer>
  );
}
