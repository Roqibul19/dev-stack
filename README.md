# 🧱 Dev Stack – Build Your Ideal Development Stack

**Dev Stack** is a React website that helps developers explore popular technologies and put together their own development stack. Browse frontend, backend, database, language, styling and DevOps tools, see each one's difficulty and rating, and add your picks to a personal **Your Stack** panel.

🔗 **Live Site:** [dev-stack-mu-snowy.vercel.app](https://dev-stack-mu-snowy.vercel.app/)
📦 **Repository:** [github.com/Roqibul19/dev-stack](https://github.com/Roqibul19/dev-stack)

---

## 🛠️ Technologies Used

- **React 19** – component-based UI
- **Vite** – fast development server and build tool
- **Tailwind CSS v4** + **DaisyUI** – utility-first styling and loading spinner
- **React-Toastify** – toast alerts
- **JSON** – technology data loaded with `fetch`
- **JavaScript (ES6+)**

---

## ✨ Key Features

1. **Build your own stack** – click "Add to Stack" on any technology card to add it to the sidebar. Once added, the button turns into "✓ Added to Stack", and trying to add the same item again shows a warning.
2. **Easy stack management** – remove any single technology with the ✕ button, or clear everything at once with "Remove All". Every action shows a toast message.
3. **One-gradient brand theme and fully responsive** – the orange → pink → violet gradient is defined once (`--brand-gradient` in `src/index.css`), so the whole site can be re-themed by changing a single value. The layout works on mobile, tablet and desktop, with a hamburger menu on small screens.

---

## 🚀 Run Locally

```bash
git clone https://github.com/Roqibul19/dev-stack.git
cd dev-stack
npm install
npm run dev
```

---

## 📁 Project Structure

```
public/
  technologies.json     # technology data (12 items)
src/
  components/
    Navbar.jsx          # sticky navbar + mobile menu
    Banner.jsx          # hero section
    Technologies.jsx    # section + grid layout
    TechCard.jsx        # single technology card
    YourStack.jsx       # sidebar with selected items
    Loader.jsx          # loading spinner
    Footer.jsx
    Logo.jsx
  App.jsx               # state, data loading, add/remove logic
  index.css             # Tailwind setup + brand gradient
```

---

## ❓ React Questions & Answers

### 1. What is JSX, and why is it used in React?
JSX is a syntax that lets us write HTML-like code inside JavaScript. React turns it into normal JavaScript function calls. We use it because it makes the UI code easy to read and write: we can see the structure of the page and mix in JavaScript values with `{ }` at the same place.

### 2. What is the difference between props and state?
**Props** are data passed into a component from its parent. The component can only read them, not change them. **State** is data that a component owns and manages itself, and it can change over time. When state changes, React re-renders the component. In short: props come from outside, state lives inside.

### 3. What does the `useState` hook do, and where did you use it in this project?
`useState` creates a piece of state and gives back the current value and a function to update it. In this project I used it in `App.jsx` for the technology list, the loading status, the error message and the selected **stack** array. I also used it in `Navbar.jsx` to open and close the mobile menu and to remember the active link.

### 4. What does the `useEffect` hook do, and why did you need it to load the JSON data?
`useEffect` runs code after the component renders, which is the right place for "side effects" like fetching data. I used it with an empty dependency array (`[]`) so the `fetch('/technologies.json')` call runs only once when the app first loads. If I fetched directly inside the component body, it would run on every render and cause an endless loop of updates.

### 5. Why does every item in a `.map()` list need a unique `key` prop?
The `key` helps React identify which item is which between renders. With a unique key, React knows exactly which item was added, removed or changed and updates only that part of the page. Without it, React may re-render the wrong items or mix up their state. I used each technology's `id` as the key.

### 6. What is conditional rendering? Show one place you used it.
Conditional rendering means showing different UI depending on a condition. In `YourStack.jsx`, if the stack is empty it shows the "Your stack is empty." message, otherwise it shows the list of selected items and the Remove All button:

```jsx
{count === 0 ? (
  <div>Your stack is empty.</div>
) : (
  <ul>{/* selected technologies */}</ul>
)}
```

I also used it for the loading spinner and for the "✓ Added to Stack" button text.

### 7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?
A parent passes data to a child through **props**, for example `<TechCard tech={tech} isAdded={...} />`. To send something back, the parent passes a **function** as a prop (like `onAdd={handleAdd}`), and the child calls that function with the data (`onAdd(tech)`). The function runs in the parent and updates the parent's state.

---

## 👤 Author

**Roqibul**
