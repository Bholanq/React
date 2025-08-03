import { createContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ChildA from './components/ChildA';

const UserContext = createContext();

function App() {

  //step1 create context
  //step2 wrap all the child inside a provider
  //step3 pass value
  //step4: consumer k andar jake consume karlo
  const[user,setUser] = useState({name:"lOVE"});
  return (
    <UserContext.Provider value ={user}>
    <ChildA/>
    </UserContext.Provider>
  );
}

export default App
export {UserContext};
