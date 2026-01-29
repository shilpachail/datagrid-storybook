import { useRef, useState } from "react";

const ROW_HEIGHT = 44;
const VISIBLE_ROWS = 15;

type Row = {
  id: number;
  name: string;
  age: number;
  status: "Active" | "Inactive";
};

type SortKey = "id" | "name" | "age";
type SortDir = "asc" | "desc";

export default function DataGrid() {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const [scrollTop, setScrollTop] = useState(0);
  const [sortKey, setSortKey] = useState<SortKey>("id");
  const [sortDir, setSortDir] = useState<SortDir>("asc");


  const [colWidth, setColWidth] = useState({
    id: 80,
    name: 300,
    age: 120,
    status: 160,
  });

  const firstNames = [
    "Aarav","Riya","Karan","Neha","Zoya","Rahul",
    "Ananya","Vikram","Pooja","Aditya","Sneha","Arjun",
  ];

  const lastNames = [
    "Sharma","Patel","Khan","Gupta","Mehta","Singh",
    "Verma","Iyer","Chopra","Malhotra","Nair","Das",
  ];

  const rows: Row[] = Array.from({ length: 50000 }, (_, i) => {
    const first = firstNames[i % firstNames.length];
    const last = lastNames[Math.floor(i / firstNames.length) % lastNames.length];

    return {
      id: i + 1,
      name: `${first} ${last} ${i + 1}`,
      age: 18 + (i % 10),
      status: i % 2 === 0 ? "Active" : "Inactive",
    };
  });

  
  const sortedRows = [...rows].sort((a, b) => {
    let result = 0;

    if (sortKey === "id") result = a.id - b.id;
    if (sortKey === "name") result = a.name.localeCompare(b.name);
    if (sortKey === "age") result = a.age - b.age;

    return sortDir === "asc" ? result : -result;
  });

  const toggleSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }

    setScrollTop(0);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  };

  
  const startIndex = Math.floor(scrollTop / ROW_HEIGHT);
  const endIndex = Math.min(startIndex + VISIBLE_ROWS, sortedRows.length);
  const visibleRows = sortedRows.slice(startIndex, endIndex);


  const startResize = (key: "id" | "name" | "age", startX: number) => {
    const startWidth = colWidth[key];

    const onMove = (e: MouseEvent) => {
      setColWidth((w) => ({
        ...w,
        [key]: Math.max(80, startWidth + (e.clientX - startX)),
      }));
    };

    const onUp = () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
  };

  
  return (
    <div className="p-6 relative">
      <h1 className="mb-2 text-center text-2xl font-semibold text-gray-800">
        Data Grid
      </h1>

      <p className="mb-3 text-center text-sm text-gray-500">
        Showing {startIndex + 1} – {endIndex} of {rows.length}
      </p>

     
      <div className="pointer-events-none absolute left-6 right-6 top-[128px] bottom-6">
        <div className="absolute top-0 bottom-0 w-px bg-gray-300" style={{ left: colWidth.id }} />
        <div
          className="absolute top-0 bottom-0 w-px bg-gray-300"
          style={{ left: colWidth.id + colWidth.name }}
        />
        <div
          className="absolute top-0 bottom-0 w-px bg-gray-300"
          style={{ left: colWidth.id + colWidth.name + colWidth.age }}
        />
      </div>

      
      <div className="flex border border-gray-300 bg-gray-100 text-sm font-semibold relative z-10">
        
        <div style={{ width: colWidth.id }} className="relative px-3 py-2 border-r border-gray-300">
          <button onClick={() => toggleSort("id")}>
            ID {sortKey === "id" && (sortDir === "asc" ? "↑" : "↓")}
          </button>
          <div
            onMouseDown={(e) => startResize("id", e.clientX)}
            className="absolute right-0 top-0 h-full w-2 cursor-col-resize hover:bg-gray-300"
          />
        </div>

       
        <div style={{ width: colWidth.name }} className="relative px-3 py-2 border-r border-gray-300">
          <button onClick={() => toggleSort("name")}>
            Name {sortKey === "name" && (sortDir === "asc" ? "↑" : "↓")}
          </button>
          <div
            onMouseDown={(e) => startResize("name", e.clientX)}
            className="absolute right-0 top-0 h-full w-2 cursor-col-resize hover:bg-gray-300"
          />
        </div>

       
        <div style={{ width: colWidth.age }} className="relative px-3 py-2 border-r border-gray-300">
          <button onClick={() => toggleSort("age")}>
            Age {sortKey === "age" && (sortDir === "asc" ? "↑" : "↓")}
          </button>
          <div
            onMouseDown={(e) => startResize("age", e.clientX)}
            className="absolute right-0 top-0 h-full w-2 cursor-col-resize hover:bg-gray-300"
          />
        </div>

        
        <div style={{ width: colWidth.status }} className="px-3 py-2">
          Status
        </div>
      </div>

     
      <div
        ref={scrollRef}
        className="overflow-auto border border-gray-300"
        style={{ height: ROW_HEIGHT * VISIBLE_ROWS }}
        onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
      >
        <div style={{ height: rows.length * ROW_HEIGHT }}>
          <div style={{ transform: `translateY(${startIndex * ROW_HEIGHT}px)` }}>
            {visibleRows.map((row) => (
              <div
                key={row.id}
                className="flex items-center text-sm border-b border-gray-200 hover:bg-gray-50"
                style={{ height: ROW_HEIGHT }}
              >
                <div style={{ width: colWidth.id }} className="px-3 border-r border-gray-200">
                  {row.id}
                </div>

                <div style={{ width: colWidth.name }} className="px-3 border-r border-gray-200">
                  {row.name}
                </div>

                <div style={{ width: colWidth.age }} className="px-3 border-r border-gray-200">
                  {row.age}
                </div>

                {/* STATUS PILL */}
                <div style={{ width: colWidth.status }} className="px-3">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium
                      ${
                        row.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                  >
                    {row.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
