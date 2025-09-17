import { useState, useEffect } from "react";

export const useCounter = (initialValue = 0)=> {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => (prev > 0  ? prev - 1 : 0));
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true; // cleanup safety
    setLoading(true);
    fetch(url)
      .then((res) => res.json())
      .then((result) => {
        if (isMounted) {
          setData(result);
          setError(null);
        }
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));

    return () => { isMounted = false; };
  }, [url]);

  return { data, loading, error };
};

