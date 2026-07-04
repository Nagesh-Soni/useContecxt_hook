import React, { useContext } from 'react'
import { UserContext } from '../App';

function ContextAPI() {
    const user = useContext(UserContext);
    const { name, Branch } = user;

  return (
   <>
    <div>{name}</div>
    <div>{Branch}</div>
   </>
  )
}

export default ContextAPI