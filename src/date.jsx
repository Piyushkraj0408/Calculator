import { useEffect, useState } from "react"
import './input.css'
function Time(){
    const [hour, setHour] = useState('00');
    const [min, setMin] = useState('00');
    const [sec, setSec] = useState('00');

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            const h = now.getHours();
            const m = now.getMinutes();
            const s = now.getSeconds();
            
            setHour(h < 10 ? '0' + h : h);
            setMin(m < 10 ? '0' + m : m);
            setSec(s < 10 ? '0' + s : s);
        }, 1000);
    
    }, [])
    
    return(
        <>
            <h2 className="text-6xl font-bold justify-center mt-80 border inline-block">{hour}:{min}:{sec}</h2>
        </>
    )
}

export default Time;