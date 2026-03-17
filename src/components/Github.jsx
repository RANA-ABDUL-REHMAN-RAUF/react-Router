import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const github = useLoaderData()
    
  return (
    <>
    <div className='text-3xl bg-gray-600 m-4 p-4 text-white text-center  '>Github Followers {github.followers}
    <img className='h-67' src={github.avatar_url} alt="" />
    </div>
    
    </>
)
}

export default Github
export const githubInfo = async () => {
    const res = await fetch("https://api.github.com/users/RANA-ABDUL-REHMAN-RAUF")
    const data = await res.json()
    return data
}