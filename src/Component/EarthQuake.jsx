export default function EarthQuake({ data, loading }) {
  const tableBody = data.map((x, i) => {
    return (
      <tr
        key={
          x?.id ?? `${x.properties?.time}-${x.geometry.coordinates.join(",")}`
        }
      >
        <td className="text-muted text-left whitespace-nowrap">{i + 1}</td>
        <td>
          <span className={`chip ${x.properties.mag?.toFixed(2) >= 7 ? 'border-mag-6': x.properties.mag?.toFixed(2) >= 4 ? 'border-mag-4' : 'border-mag-2'}`}>
            {(x.properties.mag?.toFixed(2) || "--") +
              (x.properties?.magType ?? "")}
          </span>
        </td>
        <td className="max-w-88">{x.properties?.place}</td>
        <td className="text-muted text-left whitespace-nowrap">
          {new Date(x.properties?.time).toUTCString().replaceAll("GMT", "")}
        </td>
        <td className="text-muted text-right whitespace-nowrap">
          {x.geometry?.coordinates[2].toFixed(2)}
        </td>
        <td>
          <a
            className="text-muted font-[0.75rem] underline"
            href={x.properties?.url}
            target="_blank"
          >
            Info ↗
          </a>
        </td>
      </tr>
    );
  });
  return (
    <section className="m-3 border rounded">
      <div className="panel-head">
        <h2 className="text-muted text-[0.7rem] tracking-widest m-0">
          EVENT LOG
        </h2>
        <span className="text-muted font-[0.75rem]" id="rowCount">
          {data.length}
        </span>
      </div>
      {!loading && (
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>S/N</th>
                <th>Mag</th>
                <th>Location</th>
                <th>Time (UTC)</th>
                <th style={{ textAlign: "right" }}>Depth</th>
                <th>Link</th>
              </tr>
            </thead>

            {data.length !== 0 && <tbody>{tableBody}</tbody>}
          </table>
        </div>
      )}
      {!loading && data.length === 0 && (
        <div className="text-center text-muted mt-5">No data was found</div>
      )}
    </section>
  );
}
