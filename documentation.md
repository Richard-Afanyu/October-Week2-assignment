# ReactJS Crash Course – Summary

---

## 📌 What This Video Is About

This crash course by **Traversy Media** introduces **React.js**, one of the most popular JavaScript libraries for building user interfaces.  
The tutorial covers the fundamentals of React, components, props, state, hooks, and building a simple task tracker application.

---

## 🚀 Key Topics Covered

### 1. Introduction to React

- React is a **JavaScript library** for building UIs.
- Component-based: applications are split into small, reusable pieces.
- Uses a **virtual DOM** for efficient rendering.

---

### 2. Setting Up

- Install Node.js & npm.
- Use **Create React App** or **Vite** to bootstrap a project:
  ```bash
  npx create-react-app my-app
  cd my-app
  npm start
  ```

---

### 3. Components & JSX

- Components are the building blocks of React apps.
- JSX allows writing HTML inside JavaScript.
- Example:
  ```jsx
  function Header() {
    return <h1>Hello React</h1>;
  }
  ```

---

### 4. Props & State

- **Props**: Data passed into components from parent.
- **State**: Data managed within a component that can change over time.
- Example with state hook:

  ```jsx
  import { useState } from "react";

  function Counter() {
    const [count, setCount] = useState(0);

    return (
      <div>
        <p>{count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
      </div>
    );
  }
  ```

---

### 5. Events & Conditional Rendering

- Handling events in React:
  ```jsx
  <button onClick={handleClick}>Click Me</button>
  ```
- Conditional rendering with ternaries or `&&`.

---

### 6. useEffect Hook

- For side effects like fetching data or subscriptions.

  ```jsx
  import { useEffect } from "react";

  useEffect(() => {
    console.log("Component mounted");
  }, []);
  ```

---

### 7. Building the Task Tracker App

- Features:
  - Add tasks
  - Delete tasks
  - Toggle task reminders
- Demonstrates:
  - Passing props between components
  - Lifting state up
  - Managing state with hooks
  - Using JSON server for mock backend API

---

### 8. Routing with React Router

- Add navigation between pages:
  ```bash
  npm install react-router-dom
  ```
- Example:

  ```jsx
  import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
  import About from "./components/About";

  function App() {
    return (
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Router>
    );
  }
  ```

---

## 🎯 Why It’s Helpful

- Covers React fundamentals in one practical project.
- Introduces **modern React (Hooks)** instead of class components.
- Provides hands-on experience by building a **real-world style app**.

---

## 📝 Final Thoughts

The React Crash Course gives beginners a **solid foundation** in React by combining theory with a hands-on project.  
After completing it, you’ll understand React basics and be ready to build more advanced applications.
