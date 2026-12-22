# Dev Stack
Dev Stack allow user to explore different web technologies, add their favourite technologies to a personal stack
## 🛠️ Technologies Used

-  React.js
-  TypeScript
-  Tailwind CSS
-  DaisyUI
-  React-Toastify
-  JSON
-  JavaScript (ES6+)
##Features:
### 1. Explore Technologies
Browse different technologies with their:
- Icon
- Name
- Description
- Category
- Difficulty
- Rating
- Badge
### 2. Build Your Stack
Click 'Add to stack' to add a technology to your personal stack.
### 3. Manage your stack
- Remove individual technologies
- Remove all technologies at once
- See the total number of selected technologies
- See an empty message when no technology is selected

## ❓ React Questions

**1. What is JSX, and why is it used in React?**
JSX is a syntax that lets us write HTML-like code inside JavaScript/TypeScript. React uses it because it makes the UI structure easy to read and write in the same file as the component logic.

**2. What is the difference between props and state?**
Props are data passed from a parent component to a child component, and the child cannot change them. State is data managed inside a component that can change over time, like my selected stack.

**3. What does the `useState` hook do, and where did you use it in this project?**
`useState` stores and updates data inside a component. I used it in `App.tsx` to store the selected stack (`stack`, `setStack`) and the data promise, and in `Nav.tsx` to open/close the mobile menu.

**4. What does the `useEffect` hook do, and why did you need it to load the JSON data?**
`useEffect` runs code after a component renders, mainly for side effects like fetching data from a server. Data loading is the main use: when the app loads, we fetch the technologies. In this project I created the fetch promise in `App.tsx` and read it in `TechnologyList.tsx` with the `use()` hook inside a `Suspense` boundary, which shows the loading state while the JSON loads.

**5. Why does every item in a `.map()` list need a unique `key` prop?**
React uses the `key` to tell each list item apart when items are added, removed, or reordered. A unique key (like the technology `id`) helps React update only the changed item instead of re-rendering the whole list incorrectly.

**6. What is conditional rendering? Show one place you used it.**
Conditional rendering means showing different UI based on a condition. In `AddedStack.tsx` I check `stack.length === 0` — if the stack is empty I show "Your stack is empty.", otherwise I show the stack items and the Remove All button.

**7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?**
Parent to child: the parent passes values as props, for example `App.tsx` passes `stack` and `onAdd` to `TechnologyList`. Child to parent: the parent also passes a function as a prop, and when the child calls it (like the Add to Stack button calling `onAdd(technology)`), the parent receives the data and updates its state.
