import React from 'react'
import { useState } from 'react'
// inline=> variable
//setInline=> function for that variable
//useState=> name of react hook
// react hool is functional component 
//react hook is used to replace class
const Inline = () => {
    const [inline ,setInline]=useState(0);
    return <div>Initial value: {inline}
    <button onClick ={}>Click</button></div>

  return (
    <div>
      
    </div>
  )
}

export default Inline

