// import React from 'react'
// const API_KEY = import.meta.env.VITE_SPOONACULAR_KEY;
// import { useState } from 'react'
// import axios from 'axios'
// function App() {
//   const [state,setState]= useState([])
//   useEffect(()=>{
//     axios.get(`https://api.spoonacular.com/recipes/complexSearch?...`)

//     .then((res)=>{
//       setState(res.data.results)
      
//     }).catch((err)=>{
//       console.log(err);
      
      
//     })
//   },[])
//   return (
//     <>
//     <div>
//     {state.map((dt)=>(
//       <h2>{dt.title}</h2>
//     ))}
//     </div>
//     </>
//   )

// }

// export default App

import React, { useEffect, useState } from 'react'
import axios from 'axios'

const API_KEY = import.meta.env.VITE_SPOONACULAR_KEY

function App() {
  const [recipes, setRecipes] = useState([])

  useEffect(() => {
    axios
      .get(
        `https://api.spoonacular.com/recipes/complexSearch`,
        {
          params: {
            query: 'pasta',
            number: 10,
            apiKey: API_KEY,
          },
        }
      )
      .then((res) => {
        setRecipes(res.data.results)
      })
      .catch((err) => {
        console.error(err)
      })
  }, [])

  return (
    <div>
      {recipes.map((recipe) => (
        <h2 key={recipe.id}>{recipe.title}
      <img src={recipe.image} alt="" />


        </h2>
        
      ))}
    </div>
  )
}

export default App
