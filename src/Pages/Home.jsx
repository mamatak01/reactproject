// function Home() {
//     return(
//         <>
//         <h1>New Componenet</h1>
//         Home page rendered successfully.
//         </>
//     )
// }
// export default Home

// const Home = () => {    
//     return(
//         <>
//         <h1>New Componenet</h1>
//         Home page rendered successfully.
//         </>
//     )
// }
// export default Home
// import './Home.css'

// export const Home = () => {
//     return(
//         <>
//         <main className="container">
//              <h1 style={{backgroundColor:"red", color:"white", padding:"20px"}}>New Componenet</h1>
//               Home page rendered successfully.
//         </main>
       
//         </>
//     )
// }

function Home() {
    return(
        <>      
        <div>
            <div className="bg-pink-200 flex justify-center">
                <img width="200" height="200" src ="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/960px-React-icon.svg.png" alt="React Logo"></img>
                <p className=" flex items-center text-2xl px-10 text-black"> React is a free, open-source JavaScript library developed by Meta (Facebook) used to build interactive user interfaces</p>
            </div>
        </div>
        </>
    )
}
export default Home