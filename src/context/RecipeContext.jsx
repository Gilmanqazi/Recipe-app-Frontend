import React, { createContext, useEffect, useState } from 'react'

export const recipecontext = createContext(null)

const RecipesContext = (props) => {

    const [data, setData] = useState(() => {
        const stored = localStorage.getItem("recipes")
        return stored ? JSON.parse(stored) : []
      })
 

      useEffect(() => {
        localStorage.setItem("recipes", JSON.stringify(data));
      }, [data]);

  return (
      <recipecontext.Provider value={{data,setData}}>
      {props.children}
      </recipecontext.Provider>
  );
 };

export default RecipesContext