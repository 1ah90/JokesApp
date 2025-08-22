'use client'
import { useState , useEffect } from "react";

function Home() {
  const [loadign , setLoadign] = useState(true)
  const [jokes , setJokes] = useState([])
  const [number, setNumber] = useState(jokes.length)

  // req data api 
  async function Data() {
  setLoadign(true)
  const res  = await fetch("https://v2.jokeapi.dev/joke/Any?amount=10")

  if (!res.ok) {
        throw new Error("Something went wrong with the API")
  }

  const data = await res.json();
  setJokes(data.jokes)
  setLoadign(false)
}
useEffect(()=>{
  Data()
},[])

// generate random number 
  function generateRandom() {
    if (jokes.length > 0) {
      const rand = Math.floor(Math.random() * jokes.length)
      setNumber(rand)
    }
  }
  
  return (
    <div className="flex items-center justify-center m-auto flex-col bg-orange-500 min-h-screen ">
      <h1 className="text-2xl mb-5">😂 Random Jokes</h1>
      <div className="text-center border-2 border-yellow-500 p-10 mx-5 rounded-md md:w-3xl">

      <div className="bg-yellow-800 my-10 p-10 rounded-md">
            {loadign
            ? 
            <div className="">joke Loading...</div>
            :
            number !== null && jokes.length > 0 && (
                jokes[number].type === "single" 
                  ? <p>{jokes[number].joke}</p>
                  : <>
                      <p>{jokes[number].setup}</p>
                      <p>{jokes[number].delivery}</p>
                    </>
              )       
            }
            
      </div>
      <button 
        className="bg-orange-800 text-white px-4 py-2 rounded cursor-pointer" 
        onClick={generateRandom}
      >
        Generate
      </button>

      </div>
    </div>
  )
}

export default Home