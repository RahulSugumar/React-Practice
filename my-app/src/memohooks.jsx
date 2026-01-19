import React, { useMemo, useState, useEffect, useRef, useCallback } from "react";

import Inc from './function.jsx';

function Memohooks() {
    const [name, setname] = useState("Rahul");
    const ref = useRef(null);
    const obj = useMemo(() => ({
        number: 1
    }), [])

    const changenumber = useCallback((number) => {
        return number + 1;
    }, []);

    const changename = () => {
        setname(ref.current.value);
    }
    useEffect(() => {
        console.log('objchanged');
    }, [obj]
    )

    return (
        <>
            <input type="text" ref={ref} onChange={changename} />
            <h2>My name is {name}</h2>
            <Inc changenumber={changenumber} />
        </>
    )



}

export default Memohooks;
