import { useEffect, useState, useCallback} from "react";
 
function DataFetcher(){
    const [query, setQuery] = useState('react');
    const [data, setData] = useState(null);

    const fetchData = useCallback(async () =>{
        console.log(`Fetching data for ${query}`);
        const response = await fetch(`https://api/example.com/search?=${query}`);
        const result = await response.json();
    },[query]); //query is the dependency

    useEffect(() => {
        fetchData();

    },[fetchData]); //useEffect runs only when fetchData changes


    return (
        <>
        <input type="text"
        value={query}
        onChange={e => e.target.value}
        placeholder="search"
        />
        </>
    )
    
}

export default DataFetcher