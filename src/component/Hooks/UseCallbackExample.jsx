
import React,{ useCallback, useState } from "react";

export const Button=React.memo(({incrementHandler,title})=>{
    console.log(`Button is used`);
    return(
        <>
        <button onClick={incrementHandler}>{title}</button>
        </>
    )
})
export const UseCallbackExample=()=>{




    const [count,setCount]=useState(0)
    const[state,setState]=useState(false)

    console.log(`component rerender`)
    const incrementHandler=useCallback(()=>{
        setCount((prev)=>prev+1);
    },[])
    return (<>
    <div>
        Counter:{count}
        State :{state.toString()}
        <Button incrementHandler={incrementHandler} title='Increment'/>
        <button onClick={()=>setState((prev)=>!prev)}>Change State</button>
        
    </div>
    </>)
}



// “In this example, I use React.memo to memoize the Button component so it only re-renders
//  when its props change. I also use useCallback for the incrementHandler function to ensure 
//  its reference stays the same across parent re-renders. This prevents unnecessary re-renders of the 
//  Button when the parent state changes, improving performance. In the console, you can see 
// that changing the parent state triggers the parent re-render but the memoized button does 
// not re-render unless its props actually change.”




// 1. Start with the problem your code solves:

// “In React, whenever a parent component re-renders, all its child components re-render by default.
//  This can be inefficient if the child is heavy or its props haven’t changed.”

// 2. Explain React.memo:

// “I wrapped my Button component with React.memo. This memoizes the component so that it only re-renders 
// if its props actually change. Otherwise, React skips the rendering for performance optimization.”

// 3. Explain the useCallback hook:

// “I used useCallback for the incrementHandler function. Without useCallback, 
// every time the parent component re-renders, a new function reference is created.
//  Even though the logic is the same, React.memo sees it as a changed prop and will 
//  re-render the child unnecessarily. 
//  useCallback ensures the function reference stays the same across renders,
//   so the memoized child does not re-render unless truly necessary.”

// 4. Walk through what happens in your example:

// “When I click the Change State button: the parent re-renders because state changes.
// The incrementHandler function stays the same reference due to useCallback,
//  so Button does not re-render. Only the parent logs component rerender in the console.”

// “When I click the Increment button: count changes, parent re-renders. 
// The Button may re-render because it uses the function to update count,
//  but if it doesn’t depend on count for rendering, React.memo still helps skip unnecessary DOM updates.”

// 5. Conclude the benefit:

// “Overall, combining React.memo and useCallback helps optimize performance by preventing 
// unnecessary child re-renders while maintaining correct functionality.”