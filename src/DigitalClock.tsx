import React,{useState, useEffect} from 'react';

function DigitalClock(){
    const [time,setTime] = useState(new Date());

    useEffect(()=> {
        const intervalId= setInterval(()=>{
            setTime(new Date())
        },1000);

        return ()=>{
            clearInterval(intervalId);
        }
    },[])
    function formatTime(){
        let hours= time.getHours();
        const minuts=time.getMinutes();
        const seconds= time.getSeconds();
 const meridiem = hours >= 12 ? "PM" : "AM"; // Fixed typo 
  hours = hours % 12 || 12;
  return `${hours}:${minuts}:${seconds} ${meridiem}`; // Added meridiem to the return string
    }
    
    
    return(
     <div className='colck-container'>
        <div className='clock'>
            <span>{formatTime()}</span>
        </div>
    </div>
    );
}
export default DigitalClock;