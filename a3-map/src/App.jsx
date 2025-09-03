import { useDispatch } from "react-redux";
import { setSearch, setSort } from "./store/locationsSlice";
import SearchSortBar from "./components/SearchSortBar";
import LocationList from "./components/LocationList";
import MapView from "./components/MapView";

export default function App() {
  const dispatch = useDispatch();

  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 h-screen">
      <div className="flex flex-col space-y-4 overflow-y-auto">
        <SearchSortBar
          onSearch={(val) => dispatch(setSearch(val))}
          onSort={(val) => dispatch(setSort(val))}
        />
        <LocationList />
      </div>
      <div className="h-full">
        <MapView />
      </div>
    </div>
  );
}
