import DataGrid from "./DataGrid";

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      {/* HEADER */}
      <header className="w-full bg-teal-600 shadow-sm">
        <div className="mx-auto flex h-16 items-center justify-center">
          <h1 className="text-3xl font-medium tracking-wide text-teal-50">
            DataGrid Demo
          </h1>
        </div>
      </header>

      
      <DataGrid />
    </div>
  );
}

export default App;
