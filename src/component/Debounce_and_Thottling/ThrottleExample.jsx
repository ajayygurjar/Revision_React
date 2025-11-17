import React, { useState, useMemo } from "react";

// ✅ Custom throttle function
function throttle(func, delay) {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    }
  };
}

const ThrottleExample=()=> {
  const [value, setValue] = useState("");

  // ✅ Only run handler once every 500ms
  const throttledChange = useMemo(
    () =>
      throttle((newValue) => {
        console.log("Throttled value:", newValue);
        // For example: send API request, update expensive computation, etc.
      }, 500),
    []
  );

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    throttledChange(newValue);
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Throttled Input Example</h3>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Type something..."
      />
    </div>
  );
}
export default ThrottleExample;

/*
“This component throttles user input to avoid over-triggering expensive operations. 
I built a simple throttle utility that ensures a function runs at most once every 500ms. 
I use useMemo to keep the throttled function stable across renders, 
and handle input changes in a way that keeps the UI responsive while reducing unnecessary work.”
*/



/*
🗣️ How to Explain It to the Interviewer
1. Start with the goal

“This component demonstrates how to throttle user input in React 
— meaning I want to limit how often a function runs while the user is typing,
instead of calling it on every keystroke.”

2. Explain why throttling is needed

“Normally, the onChange event fires every time a user types a character. 
If I use that to call an API or do an expensive operation, it can cause performance issues 
or rate-limit problems.
Throttling helps by making sure the callback only runs at most once in a given time window 
— in this case, every 500ms.”

3. Walk through your custom throttle function

“I wrote a small throttle() helper that takes a function and a delay.
It tracks the time of the last function call using lastCall, and only runs the function again 
if enough time has passed (now - lastCall >= delay).
Otherwise, it ignores intermediate calls.”

You could even summarize it as:

“So it ensures that no matter how fast you trigger it, the function only executes periodically.”

4. Explain how you use it with React

“Inside the component, I use useMemo to create a single throttled version of my change handler. 
I memoize it so that React doesn’t recreate the throttled function on every render — 
otherwise it would reset the timer each time.”

5. Describe the event handler

“The handleChange function updates local state immediately for UI responsiveness, 
but also calls the throttled function so that expensive work (like API calls) happens less frequently.”

6. Talk about the user experience

“From the user’s perspective, typing feels instant because the input value updates immediately.
But under the hood, the heavy operation runs at most once every half second — so performance is smooth.”

7. (Bonus) Mention improvements or variations

If you want to impress them:

“I could easily swap throttling with a debounce approach if I only wanted the action to trigger after typing stops 
— for example, in a live search bar. I can also extend this to cancel or reset timeouts if needed.”
*/ 