import { useState,useRef } from "react";

export default function App(){
// Q1. Create a search Directory using React JS. Take input as an “id” from user and get the data of that particular user. Render details of a user as shown below in the screenshot.
    
    // API to get user data: https://jsonplaceholder.typicode.com/users/<id>
    
    // Here <id> should be your user input.
  function SearchDirectory(){
  const [userid,setuserId] = useState("");
  const [getdataDirectory,showGetDatatDirectory]= useState({});
  const handleInput =(event)=>{
    setuserId(event.target.value);
  }
const handleGetData = async ()=>{
  try{
console.log("Buttton Clicked");
const response =await fetch(`https://jsonplaceholder.typicode.com/users/${userid}`);
console.log(response);
let data =await response.json();
console.log(data);
return showGetDatatDirectory(data);

  }
  catch(error){
    console.log(error);
  }
}
return(
  <div>
    <h1>Search Directory</h1>
    <input type="text" onChange={handleInput} />
    <button onClick={handleGetData}>Get Data</button>
    {getdataDirectory && (<div>
      <br />
      <h2>Name:{getdataDirectory.name}</h2>
      <br />
      <h2>Email:{getdataDirectory.email}</h2>
      <br />
      <h2>Phone:{getdataDirectory.phone}</h2>
      <br />
      <h2>Gender:{getdataDirectory.username}</h2>
      <br />
      <h2>Address:{getdataDirectory.address.street}, {getdataDirectory.address.suite}, {getdataDirectory.address.city}, {getdataDirectory.address.zipcode}</h2>
      </div>)}
  </div>
) 
 }

//  Create a timer in React JS. On click of start button the timer should start and on click of stop button it should stop at that number. Also create a reset button, to reset the count to 0.
function MyTimer(){
const [count, setCount] = useState(0);
// Stores values without re-rendering.
  const intervalRef = useRef(null);

  // Start Timer
  const handleStart = () => {

    // Prevent multiple timers
    if (intervalRef.current !== null) return;

    intervalRef.current = setInterval(() => {
      setCount((prevCount) => prevCount + 1);
    }, 1000);
  };

  // Stop Timer
  const handleStop = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  // Reset Timer
  const handleReset = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setCount(0);
  };

  return(
    <div>
      <button onClick={handleStart} style={{margin:"20px"}}>Start</button>
      <button onClick={handleStop} style={{margin:"20px"}}>Stop</button>
      <button onClick={handleReset} style={{margin:"20px"}}>Reset</button>
      <p>Timer:{count}</p>
    </div>
  )
}
return(
  <>
  <SearchDirectory />
  <br />
  <MyTimer />
  </>
);
}
