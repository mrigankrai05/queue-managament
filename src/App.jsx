import { useState } from 'react'
import './App.css'
import Form from './components/Form'
import Display from './components/Display'

function App() {
  const [applist,setApplist]=useState([])

  function adda(name,appointment){
    setApplist(prev =>{
      return [...prev,{name:name,appointment:appointment,id: new Date().toISOString(),status:"Waiting"}]
    })
  }

  function deleteapp(id){
    setApplist(prev =>{
      return prev.filter(item => item.id !== id);
    })
  }

  function updateapp(id,status){
    setApplist(prev =>{
      return prev.map(item => item.id === id ? {...item,status:status} : item)
    })
  }

  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-black px-8 py-6">
        
        <h1 className="text-center text-3xl font-bold tracking-wide text-sky-500 mb-10">
          QUEUE MANAGEMENT SYSTEM
        </h1>
        <div className="flex justify-center items-start gap-20 flex-wrap">
          <Form adda={adda} />
          <Display
            applist={applist}
            deleteapp={deleteapp}
            updateapp={updateapp}
          />
        </div>

      </div>
    </>
  );

}

export default App
