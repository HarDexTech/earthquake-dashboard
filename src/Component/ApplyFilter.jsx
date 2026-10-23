import { useState, useRef } from "react";
export default function ApplyFilter({ filter}) {
  const [mag, setMag] = useState(2.0);
  const formRef = useRef(null);

  return (
    <div className="m-3 border rounded p-3">
      <div className="flex justify-between mb-2">
        <div className="text-muted text-[0.7rem] tracking-widest">
          QUERY FILTERS
        </div>

        <div className="hidden xs:flex gap-2">
          {/* resets all inputs in the form */}
          <button
            type="button"
            onClick={() => {
              formRef.current.reset();
              setMag(2.0);
              filter()
            }}
          >
            Reset
          </button>

          {/* refetches data from api and updates if there're newer ones */}
          {/* <button type="button" className="primary">
            Refresh
          </button> */}

          {/* submits the form */}
          <button type="submit" form="quake-filters" className="primary">
            Apply Filters
          </button>
        </div>
      </div>

      <form
        ref={formRef}
        id="quake-filters"
        className="flex flex-col gap-4 xs:grid xs:gap-5 xs:mt-5 xs:grid-cols-[repeat(auto-fit,minmax(300px,1fr))]"
        onSubmit={filter}
      >
        <div className="xs:w-75">
          <label htmlFor="mag">
            MIN MAGNITUDE <span className="float-right">{mag}</span>
          </label>
          <input
            className="w-full accent-primary"
            name="mag"
            id="mag"
            type="range"
            min={0}
            max={8}
            step={0.5}
            defaultValue={mag}
            onChange={(e) => setMag(Number(e.target.value))}
          />
        </div>

        <div className="xs:w-75">
          <label htmlFor="start">start date</label>
          <input type="date" id="start" name="start" />
        </div>

        <div className="xs:w-75">
          <label htmlFor="end">end date</label>
          <input type="date" id="end" name="end" />
        </div>

        <div className="xs:w-75">
          <label htmlFor="sort">sort by</label>
          <select name="sort" id="sort">
            <option value="time-desc">Newest first</option>
            <option value="time-asc">Oldest first</option>
            <option value="mag-desc">Strongest first</option>
            <option value="mag-asc">Weakest first</option>
          </select>
        </div>

        <button type="submit" className="primary xs:hidden">
          Apply Filters
        </button>
      </form>
    </div>
  );
}
