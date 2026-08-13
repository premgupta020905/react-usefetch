import useFetch from "./hooks/useFetch";
import Card from "./components/Card";
import "./App.css";

function App() {
  const url = "https://jsonplaceholder.typicode.com/photos";

  // refetch ka option
  const { data, loading, error, refetch } = useFetch(url);

  // Array for cards
  const colors = [
    "#5DADE2", "#F4D03F", "#EC7063", "#58D68D", "#AF7AC5", "#F5B041",
    "#48C9B0", "#E74C3C", "#3498DB", "#F39C12", "#2ECC71", "#9B59B6",
    "#5DADE2", "#F4D03F", "#EC7063", "#58D68D", "#AF7AC5", "#F5B041",
    "#48C9B0", "#E74C3C", "#3498DB", "#F39C12", "#2ECC71", "#9B59B6",
    "#5DADE2", "#F4D03F", "#EC7063", "#58D68D", "#AF7AC5", "#F5B041",
    "#48C9B0", "#E74C3C", "#3498DB", "#F39C12", "#2ECC71", "#9B59B6",
  ];

  // For Loading
  if (loading) {
    return (
      <h2 className="text-center text-2xl font-bold text-white mt-90">
        Loading...
      </h2>
    );
  }

  // For Error handling with retry button
  if (error) {
    return (
      <div className="text-center mt-90">
        <h2 className="text-2xl font-bold text-red-500 mb-4">
          Error: {error}
        </h2>
        <button
          onClick={refetch}
          className="px-4 py-2 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-600 transition-all"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black p-8">
      // Header section with manual Refetch trigger button 
      <div className="flex justify-between items-center max-w-6xl mx-auto mb-10">
        <h1 className="text-4xl font-bold text-white">Photos</h1>
        <button
          onClick={refetch}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg cursor-pointer transition-all"
        >
          Refetch Data
        </button>
      </div>

      // Photo Cards Grid 
      <div className="grid grid-cols-4 gap-8 max-w-6xl mx-auto">
        {data &&
          data.slice(0, 36).map((photo, index) => (
            <Card
              key={photo.id}
              title={photo.title}
              color={colors[index]}
            />
          ))}
      </div>
    </div>
  );
}

export default App;