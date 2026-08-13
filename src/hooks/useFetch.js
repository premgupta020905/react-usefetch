import { useState, useEffect } from "react";

// memory ke andar store karna aur cached response data rakhna
// duplicate API call avoid karna
const cache = {};

function useFetch(url) {
  // state variable for data, loading , error
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // refetch manually trigger karne ke liye
  const [refetchIndex, setRefetchIndex] = useState(0);

  useEffect(() => {
    // URL valid hai ya nahi check karne kai liye
    if (!url) return;

    // STEP 1: cache check karne kai liye
    // agar cache mein data hai aur manual refetch nahi hai to cached data use karenge
    if (cache[url] && refetchIndex === 0) {
      setData(cache[url]);
      setLoading(false);
      return;
    }

    // new fetch call se pehle loading aur error states reset karne kai liye
    setLoading(true);
    setError(null);

    // STEP 2: abort controller
    // abort controller iska use unamount ya url change pe ongoing request cancel ho jaayegi
    const controller = new AbortController();
    const signal = controller.signal;

    // STEP 3: API fetch call 
    fetch(url, { signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP Error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((result) => {
        cache[url] = result;
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        // agar fetch intentionally cancel kiya hai to usko error nahi samjhega
        if (err.name === "AbortError") {
          console.log("Fetch request aborted successfully.");
          return;
        }

        // error message ko safely string mein serialize karega
        const errorMessage =
          typeof err === "string"
            ? err
            : err?.message || "Something went wrong while fetching data.";

        setError(errorMessage);
        setLoading(false);
      });

    // STEP 4: cleanup function
    // component unmount hone se pehle agar response pending hai to fetch request abort karega
    return () => {
      controller.abort();
    };
  }, [url, refetchIndex]); // URL ya refetch counter change hote hi effect re-run karega

  // STEP 5: manual refetch handler
  // refetchIndex increment hote hi useEffect dobara run hoga
  const refetch = () => {
    setRefetchIndex((prevIndex) => prevIndex + 1);
  };

  return { data, loading, error, refetch };
}

export default useFetch;