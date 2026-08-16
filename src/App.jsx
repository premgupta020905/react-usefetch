import useFetch from "./hooks/useFetch";
import Card from "./components/Card";
import "./App.css";

function App() {
  const url = "https://jsonplaceholder.typicode.com/photos";
  // data kai liye

  const {data, loading, error, refetch} = useFetch(url);
  // Ye destructuring hai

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

  // For Loading
  if (loading) {
    return <h2 className="text-center text-2xl font-bold text-white mt-90">Loading...</h2>
  }

  // For Error handling with retry button
  if (error) {
    return <h2 className="text-2xl font-bold text-red-500 mb-4">Error: {error.message}</h2>
  }

  return (
    <div className="w-full bg-black">
      <div className="sticky z-20 top-0 bg-black p-5 ">
        <h1 className="relative text-white text-center text-4xl font-bold ">Photo</h1>
        <button className="absolute top-5 right-20 text-xl bg-yellow-500 px-2 py-2 border-2 boreder-white rounded-full text-white" onClick={refetch}>Refetch</button>
      </div>
      <div className="max-w-7xl grid grid-cols-4 gap-10 mx-auto py-5 ">

        {/* limited card kai liye data.slice use kiya kyuki api se joh data aara tha wo jyada data tha */}
        {/* aur color bhi 2 baar aur repeat kardiya 36 = 36 */} 

        {data.slice(0,36).map((photo, index) => (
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