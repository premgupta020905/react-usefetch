import { useState } from 'react'
import useFetch from "./hooks/useFetch";
import Card from "./components/Card";
import "./App.css";

function App() {

  const url = "https://jsonplaceholder.typicode.com/photos";

  const { data, loading, error } = useFetch(url);

  const colors = [
    "#5DADE2",
    "#F4D03F",
    "#EC7063",
    "#58D68D",
    "#AF7AC5",
    "#F5B041",
    "#48C9B0",
    "#E74C3C",
    "#3498DB",
    "#F39C12",
    "#2ECC71",
    "#9B59B6",
    "#5DADE2",
    "#F4D03F",
    "#EC7063",
    "#58D68D",
    "#AF7AC5",
    "#F5B041",
    "#48C9B0",
    "#E74C3C",
    "#3498DB",
    "#F39C12",
    "#2ECC71",
    "#9B59B6",
    "#5DADE2",
    "#F4D03F",
    "#EC7063",
    "#58D68D",
    "#AF7AC5",
    "#F5B041",
    "#48C9B0",
    "#E74C3C",
    "#3498DB",
    "#F39C12",
    "#2ECC71",
    "#9B59B6",
  ];

  if (loading) {
    return (
      <h2 className="text-center text-2xl font-bold mt-90">
        Loading...
      </h2>
    );
  }

  if (error) {
    return (
      <h2 className="text-center text-2xl font-bold text-red-500 mt-90">
        Error: {error.message}
      </h2>
    );
  }

  return (
    <div className="min-h-screen bg-black p-8">

      <h1 className="text-4xl font-bold text-center text-white mb-10">
        Photos
      </h1>

      <div className="grid grid-cols-4 gap-8 max-w-6xl mx-auto">
        {data.slice(0, 36).map((photo, index) => (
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