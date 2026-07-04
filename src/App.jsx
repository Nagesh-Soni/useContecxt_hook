import { useState } from 'react'
import One from './components/One'
import { createContext } from 'react'

//step 1 create context 
const UserContext = createContext()

//step 2 wrap all childs inside the provider
//step 3 pass values 
//step 4 consumes value in the child components , where needed the value passed to ContextAPI.jsx

function App() {
  const [user , setUser] = useState({name : "Nagesh Soni" , Branch: "CSE"})
  return (
    <>
    <UserContext.Provider value={user}>
      <One/>
    </UserContext.Provider>
  

   
    </>
  )
}
export default App
export {UserContext}