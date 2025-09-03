import { useSelector, useDispatch } from "react-redux";
import { selectLocation } from "../store/locationsSlice";
import { useEffect, useRef } from "react";

export default function LocationList() {
  const { filtered, highlightedId } = useSelector((state) => state.locations);
  const dispatch = useDispatch();
  const listRef = useRef({});

  useEffect(() => {
    if (highlightedId && listRef.current[highlightedId]) {
      listRef.current[highlightedId].scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [highlightedId]);

  return (
    <div className="space-y-2">
      {filtered.map((loc) => (
        <div
          key={loc.id}
          ref={(el) => (listRef.current[loc.id] = el)}
          className={`border p-2 rounded cursor-pointer ${
            highlightedId === loc.id
              ? "bg-yellow-100 border-yellow-400"
              : "hover:bg-gray-100"
          }`}
          onClick={() => dispatch(selectLocation(loc))}
        >
          <h2 className="font-bold">{loc.name}</h2>
          <p className="text-sm">{loc.description}</p>
          <span className="text-yellow-500">⭐ {loc.rating}</span>
        </div>
      ))}
    </div>
  );
}
