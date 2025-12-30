import { useRef, useState } from "react";
import FirstComponent from "./Components/firstComponent";
import ToDo from "./components/ToDo";

// // let x = "Heloo Mava..";
// let array = ["User1", "User2", "User3", "User4"];

// let Gender = "boy";
function App() {

  // const [a, seta] = useState(0);

  // const btnClick = () => {
  //   console.log("You Clicked the click event function");
  //   seta(a + 1);
  // }

  // const [data, setData] = useState([]);
  // const inputRef = useRef(null);
  return (
    <div>

      {/* Example1
      {x}
      {array.map((User) =>{return <h2>{User}</h2>})} */}

      {/* Example 2
      {Gender === "boy" ? <h1>You are a boy</h1> : <h1>You are a Girl</h1>} */}


      {/* Example 3 */}
      {/* {a}<br></br> */}
      {/* <button onClick={() =>{btnClick()}}>Clock Me</button>
      <FirstComponent data={a} fn={seta}/> */}


      {/* Example 4
      <input type="text" name="" id="" ref={inputRef} />
      <button onClick={() => {setData([...data,inputRef.current.value])}}>Submit</button>
      {data.map((item,index) => {return <h1 key={index}>{item}</h1>})} */}


      <ToDo />
    </div>
  )
}

export default App