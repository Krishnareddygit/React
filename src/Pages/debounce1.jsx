import { useEffect, useState } from "react";
 
function useDebounce(value, delay){
    const [debouncedValue, setDebouncedValue] = useState(value);
    const [count, setCount] = useState(0);
 
    useEffect( () => {
 
        setCount( prev => prev+1);
        console.log(count);
 
        const timer = setTimeout( () => {
            setDebouncedValue(value);
        }, delay);
 
        return () => {
            clearTimeout(timer);
        };
    }, [value, delay]);
 
    return debouncedValue;
}

export default useDebounce;
 