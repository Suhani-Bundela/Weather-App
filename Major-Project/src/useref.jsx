// import { useState,useRef} from "react";

// function Akhil(){

//     const [color,setColor]=useState();

//     const ref=useRef();

//     const handleClick=()=>{
//          ref.current.focus();

//     }
//     return(
//         <div>
//             {/* <button ref={ref} style={color}>Main Button</button> */}
//             <input ref={ref} placeholder="Enter name" />
//             <br></br>
//             <br></br>
//             <button onClick={handleClick}>Click me</button>


//         </div>
//     )
// }

// export default Akhil;
// import { useRef, useState } from "react";


// function Suhani(){

//     const [count, setCount] = useState(0);
//     const suhnaiRef = useRef(0);


//     return (
//         <>
//         SuhaniRef: {suhnaiRef.current}
//         <br />
//         Count: {count}
//         <br />
        
//         <button onClick={() =>console.log(suhnaiRef.current++)}>ref Update</button>
//         <button onClick={() => setCount(count + 1)}>Count Update</button>
//         </>
//     )
// }

// export default Suhani;