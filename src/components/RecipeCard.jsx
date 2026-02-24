import React from 'react'
import { Link } from 'react-router-dom'

const RecipeCard = (props) => {


  return (
    <Link to={`/recipes/details/${props.e.id}`}>
      <div
    className=' hover:scale-102 duration-150 h-[400px] w-[300px] bg-gray-600 rounded-2xl flex flex-col'
    key={props.e.id}
  >
    <div className='h-[22vh] w-full flex items-center px-2 mt-3'>
      <img
        className='h-full w-full object-cover rounded-2xl'
        src={props.e.image}
        alt=""
      />
    </div>
    <div>
      <h1 className='font-bold text-xl px-2 py-2'>{props.e.title}</h1>
      <h3 className='font-bold text-2xl px-2 py-2'>{props.e.chef}</h3>
      <p className='text-xs font-medium px-2 py-2'>{props.e.description.slice(0,100)}... <small className='text-blue-400'>more</small></p>
      <p className='text-xs font-bold px-2 py-2'>{props.e.ingredients}</p>
      <p className='text-xs font-bold px-2 py-2'>{props.e.instructions}</p>
      <span className='text-green-600 font-extrabold px-2 py-2'>
        {props.e.categories}
      </span>
    </div>
  </div>
  </Link>
  )
}

export default RecipeCard