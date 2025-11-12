import { useEffect, useState } from "react"

const Counter=()=>{

    const [count, setCount] = useState(0)
    const [textP, setTextP] = useState('')
    const increment=()=> setCount(count + 1)

    //Mount
    // useEffect(()=>{
    //     console.log("Mount")
    // },[])
    //Update
    // useEffect(()=>{
    //     console.log('Update')
    // })
    //  useEffect(()=>{
    //     console.log('Update')
    // },[count])
    //Unmount
    // useEffect(()=>{
    //     return ()=> console.log('Unmount')
    // })

    return(
        <div>
            <h2>Counter Component</h2>
            <button onClick={()=> count > 0 && setCount(count -1)}>-</button>
            <span>{count}</span>
            <button onClick={increment}>+</button>
            <br/>
            <br/>
            <button onClick={()=> setTextP('')}>Reset</button>
            <input value={textP} type="text" onChange={(e)=> setTextP(e.target.value)}/>
            <h2>{textP}</h2>
        </div>
    )
}

export default Counter