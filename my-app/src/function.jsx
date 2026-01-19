import React, { useEffect, useState } from "react";

export default function Increment({ changenumber }) {

    const [number, setnumber] = useState(0);
    useEffect(() => {
        console.log('rendered');
    }, [changenumber])
    return (
        <div>
            <button onClick={() => setnumber(changenumber(number))}>
                number
            </button>
            {number}
        </div>
    )
}