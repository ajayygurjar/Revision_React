import { useState, useMemo } from "react";

const UseMemoExample = () => {
  const [number, setNumber] = useState(0);
  const [state, setState] = useState(false);

  const increment = () => {
    setNumber((prev) => prev + 1);
  };

  // ✅ useMemo example with console.log
  const doubleNumber = useMemo(() => {
    console.log("Calculating doubleNumber..."); // 👀 runs only when `number` changes
    return number * 2;
  }, [number]);

  console.log("Component rendered"); // 👀 runs on *every render*

  return (
    <>
      <div>Number: {number}</div>
      <button onClick={increment}>Increment</button>
      <br />
      <br />
      <div>Double Number: {doubleNumber}</div>
      <br />
      <br />
      <div>State: {state.toString()}</div>
      <button onClick={() => setState((prev) => !prev)}>Change State</button>
    </>
  );
};

export default UseMemoExample;



/*

🗣️ Step-by-Step Explanation for Interview
1. Start with the problem

“Normally, when a React component re-renders, every piece of logic inside it runs again 
— including any derived calculations.
If that calculation is heavy, it can hurt performance.”

2. Introduce useMemo

“To prevent unnecessary recalculations, I can use React’s useMemo hook.
It memoizes (stores) the result of a computation and only recomputes it when its dependencies change.”

3. Walk through your code

“Here, I have two states:

number (which I can increment), and

state (a boolean I can toggle).

I use useMemo to compute doubleNumber = number * 2.
The dependency array [number] ensures this value only recalculates when number changes.”

4. Show the console output

“I added two console logs:

Component rendered → runs on every render

Calculating doubleNumber... → runs only when number changes.”

Then show the behavior:

Click Increment → both logs appear
→ “That means the memoized value was recalculated.”

Click Change State → only Component rendered appears
→ “That means the component re-rendered, but React reused the memoized value instead of recalculating.”

5. Explain why this matters

“In this small example the calculation is trivial, but in real applications 
— like filtering large data sets or computing derived metrics 
— useMemo prevents wasted work and improves performance.”

🧠 Short, Natural “Interview Answer” (1–2 minutes)

You can memorize or paraphrase this:

“This example demonstrates how useMemo helps optimize performance by memoizing derived values.
I have two states — a number and a state boolean. The doubleNumber value is computed using useMemo, 
which only recalculates when the number changes.
I added console logs to show the behavior: every render logs ‘Component rendered’, 
but the ‘Calculating doubleNumber...’ log only appears when the number changes.
That proves React is reusing the cached result when unrelated state changes, 
which is exactly how useMemo prevents unnecessary computations.”

💡 Bonus Tip:

If the interviewer asks when not to use useMemo, you can say:

“If a computation is lightweight or the component rarely re-renders, useMemo might add unnecessary complexity. 
It’s best used for expensive operations or derived data that depends on specific values.”
*/