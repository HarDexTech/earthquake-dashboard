import useEarthQuake from "./Hooks/useEarthQuake";
import Header from "./Component/Header";
import EarthQuake from "./Component/EarthQuake";
import ErrorNotification from "./Component/ErrorNotification";
import ApplyFilter from "./Component/ApplyFilter";
import { useState } from "react";
import Cards from "./Component/Cards";

export default function App() {
  //get only data for the present w
  const end = new Date();
  const endTime = end.toLocaleDateString("sv-SE");
  const start = new Date();
  const startTime = new Date(
    start.setDate(end.getDate() - 1),
  ).toLocaleDateString("sv-SE");
  const [filters, setFilters] = useState({ startTime, endTime });

  const { data, error, loading, setError } = useEarthQuake(filters);

  function getFilters(event) {
    event?.preventDefault();
    const form = new FormData(event?.currentTarget);
    const obj = {
      startTime: form.get("start") || startTime,
      endTime: form.get("end") || endTime,
      mag: Number(form.get("mag")) || 2.0,
      sort: form.get("sort"),
    };
    setFilters(obj);
  }

  const mags = data.map((q) => q.properties.mag).filter(Number.isFinite);
  const indexOfLargestMag = mags.indexOf(Math.max(...mags));
  const largestMagQuake = data[indexOfLargestMag];
  const averageMag = mags.length
    ? mags.reduce((a, b) => a + b, 0) / mags.length
    : null;
  const depths = data
    .map((q) => Number(q.geometry?.coordinates[2].toFixed(2)))
    .filter(Number.isFinite);
  const avgDepth = depths.length
    ? depths.reduce((a, b) => a + b, 0) / depths.length
    : null;
  return (
    <>
      <Header />
      <ApplyFilter filter={getFilters} />
      <article className="m-3 stats">
        <Cards
          name={"Events matched"}
          value={data.length}
          text={"in selected window"}
          color="#2fc4d6"
        />
        <Cards
          name={"Average magnitude"}
          value={averageMag?.toFixed(2) ?? "--"}
          text={"mean of all events"}
          color="#e5d24a"
        />
        <Cards
          name={"Strongest quake"}
          value={largestMagQuake?.properties.mag ?? "--"}
          text={largestMagQuake?.properties.place ?? "--"}
          color="#c0392b"
        />
        <Cards
          name={"Average depth"}
          value={avgDepth?.toFixed(2) + " km"}
          text={""}
          color="#3ecf8e"
        />
      </article>
      <EarthQuake data={data} loading={loading} />

      {error && (
        <ErrorNotification
          error={error}
          backgroundColor="bg-mag-6"
          onClose={() => setError(null)}
        />
      )}

      {loading && <div className="loader text-center "></div>}
    </>
  );
}
