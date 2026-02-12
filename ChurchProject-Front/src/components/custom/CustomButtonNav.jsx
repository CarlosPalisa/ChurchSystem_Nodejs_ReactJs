import React from 'react'
import { NavLink } from 'react-router-dom'

export default function CustomButtonNav({
    text,
    onClick,
    to
}) {
  return (
   <NavLink
        to={ to }
        className=" px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        onClick = { onClick }       
      >
        { text }
    </NavLink>
  )
}
