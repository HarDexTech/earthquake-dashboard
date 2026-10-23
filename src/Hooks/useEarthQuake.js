import { useEffect, useState } from "react";

export default function useEarthQuake({ startTime, endTime, mag = 2.0 }) {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchEarthquakes() {
      setLoading(true);
      setError(null);

      try {
        const url =
          `https://earthquake.usgs.gov/fdsnws/event/1/query` +
          `?format=geojson&starttime=${startTime}&endtime=${endTime}&minmagnitude=${mag}`;

        const response = await fetch(url);

        if (!response.ok) {
          if (response.status === 400) {
            setLoading(false);
            setError(
              "Events exceeds search limit of 20,000. Modify the search to match fewer events.",
            );
            return;
          }
          setError("Error fetching data");
          setLoading(false);
          return;
        }

        const result = await response.json();
        setData(result.features);
        // setData([]);
        setLoading(false);
      } catch (e) {
        console.log(e);
        setLoading(false);
        setError(e);
      }
    }

    fetchEarthquakes();
  }, [startTime, endTime, mag]); // only refetches if any of these parameters changes

  return { data, error, loading, setError };
}
