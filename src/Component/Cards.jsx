export default function Cards({ name, value, text, color }) {
  return (
    <div className="p-5 relative overflow-hidden bg-card panel">
      <i className="bar" style={{ background: color }}></i>
      <p className="m0 text-[0.7rem] uppercase text-muted tracking-[0.2em]">
        {name}
      </p>
      <p style={{ color }} className="text-[2.1rem] mt-4 mb-[0.4rem]">
        {value}
      </p>
      <p className="m0 text-[0.72rem] text-muted tracking-[0.2em] overflow-hidden text-ellipsis text-nowrap">
        {text}
      </p>
    </div>
  );
}
