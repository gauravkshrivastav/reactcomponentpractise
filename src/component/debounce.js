import { useEffect, useMemo, useState } from "react";

// Debounce utility function
const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

const DebouncedSearch = () => {
  const [query, setQuery] = useState("");

  const handleSearch = (value) => {
    console.log("API Call → Searching for:", value);
    // You can call an actual API here instead
  };

  // Debounce wrapper - memoized so it's not recreated on every render
  const debouncedSearch = useMemo(() => debounce(handleSearch, 500), []);

//   const debouncedSearch = debounce(handleSearch, 500);


  useEffect(() => {
    const debounces  = constdeboucesearch(query);
      return debounces;
    // if (query.trim()) debouncedSearch(query);
  }, [query]);


 const constdeboucesearch = (query)=>{
    const timer = setTimeout(() => {
        if (query) {
          console.log("Searching for:", query); // mimic API call
        }
      }, 500);
      // Cleanup on every re-render
      return () => clearTimeout(timer);
  }

  return (
    <>
      <h3>Search (with Debounce)</h3>
      <input
        type="text"
        placeholder="Type to search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </>
  );
};

export default DebouncedSearch;
