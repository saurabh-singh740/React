import React, { useMemo, useState } from 'react'
//usememo  memoization:it is storing this inside a cache
const Contact = () => {
  const expensivecalculation=(num)=>{
    console.log("calculating...");
    for(let i=0;i<10000000;i++){
      num+=1;
    }
    return num;
    

  }
  const[count,setCount]=useState(0)
  const[todos,setTodos]=useState([])
  const calculation = useMemo(() => expensivecalculation(count), [count]);
  const increment= ()=>{
    setCount((e)=>e+1)

  }
  const addtodo=()=>{
    setTodos((t)=>[...t,"new todo"])
  }
  
  return (
    <div>
      <div>
        <h2>My Todos</h2>
        {todos.map((todo,index)=>{
          return<p key={index}>{todo}</p>
        })
        
        }
        <button onClick={addtodo}>Add todo</button>
      </div>
      <hr/>
      <div>
        Count:{count}
        <button onClick={increment}>+</button>
        <h2>expensive calculation</h2>
        {calculation}
      </div>
    </div>
  )
}

export default Contact