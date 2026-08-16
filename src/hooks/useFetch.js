import {useState, useEffect} from 'react'
// useState stores our data, loading status and error

const cache = {}; //pura cache store karne kai liye 

function useFetch(url) {

  const [data, setData] = useState(null);
  // Stores the data received from the API

  const [loading, setLoading] = useState(true);
  // Keeps track of whether the API request is loading

  const [error, setError] = useState(null);
  // Stores any error that happens during the request

  const [refetchIndex, setRefetchIndex] = useState(0);
  // useEffect ko dobara chalane kai liye 

  useEffect(() => {

    // Start loading for the new request
    setLoading(true);

    // Clear any previous error
    setError(null);

    const controller = new AbortController();
    // ye ek controller hai joh joh api request ko cancel kar sakta hai 

    if (cache[url] && refetchIndex === 0){
      setData(cache[url]);
      setLoading(false);
      return;
    }

    fetch(url,{
      signal: controller.signal 
    })
    .then((response) => {
      if(!response.ok){ //boolean value hia 
        throw new Error("Failed to fecth data");
      }
      return response.json();
      //data mein convert karne ke liye
    })
    .then((result) => {
      cache[url] = result; //api response ko save karne kai liye
      setData(result);
      setLoading(false);
    })
    .catch((err) => {
      if (err.name === "AbortError"){
        return;
      }

      const message = 
      err instanceof Error
      ? err.message     //jsx ka error aayega toh ye erro aayega 
      : String(err);    //agar nahi toh ye
      setError(message);
      setLoading(false);
    });

    return () => {
      controller.abort();
    };
    // request ko cancel karne kai liye

  },[url, refetchIndex]);
  // Fetch data when the URL changes or refetch is triggered

  const refetch = () => {
    setRefetchIndex((prev) => prev + 1);
  }

  return { data, loading, error, refetch };

}

export default useFetch