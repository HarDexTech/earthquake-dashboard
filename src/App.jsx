import useEarthQuake from "./Hooks/useEarthQuake";
import Header from "./Component/Header";
import EarthQuake from "./Component/EarthQuake";
import ErrorNotification from "./Component/ErrorNotification";

export default function App() {
  //get only data for the present w
  let endTime = new Date();
  endTime = endTime.toLocaleDateString("sv-SE");
  let startTime = new Date();
  startTime = new Date(startTime.setDate(1)).toLocaleDateString("sv-SE");
  // startTime = "2026-07-01";

  const { data, error, loading, setError } = useEarthQuake({
    startTime,
    endTime,
  });

  return (
    <>
      <Header />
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
