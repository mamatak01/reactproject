
// import './App.css'
// import {Home}  from './Pages/Home.jsx'
// import About from './Pages/About.jsx'
// import {Navbar} from './Shared/Navbar.jsx'
// import { Footer } from './Shared/Footer.jsx'

// function App() {

// return(
// <>
// {/* fragment is used to define a list of elements */}
//  <h1>Welcome to React</h1>

//  <Home />
//  <About />
//  <Navbar />
//  <Footer />
// </>
// )
// }
// export default App
import Home from './Pages/Home.jsx'
import { useState } from 'react'

function App() {   
    
    
     const [count, setCount] = useState(0);

        function increaseCount() {
          const counter = count + 1; 
          setCount(counter);   
          console.log("Counter increament:",counter);
        }

        function decreaseCount() {
            const counter = count - 1;
            setCount(counter);
            console.log("Counter decreament:",counter);
        }

    return (
        <>
         {/* <div className="bg-blue-400">
            <span className="text-center w-full block text-[30px] font-bold py-6 bg-amber-300" >Frontend</span>
            <p className="text-center text-xl font-extralight pt-4 ">We will learn react.js</p>
        </div> */}
        {/* <Home /> */}

       
        <div>
            <p className=" bg-amber-200 text-center text-3xl  text-white font-bold py-2">
                {/* Count: {count} */} 
                `Count : ${count}`
                
                </p>

            <div className="flex justify-center"> 
             <button  className=" px-4 py-2 bg-red-500" type="submit" onClick={increaseCount}>Increment</button>
            <button className=" px-4 py-2 bg-blue-500" type="submit" onClick={decreaseCount}>Decrement</button>   
            </div>
            
        </div>
        </>
    )}

    export default App  

