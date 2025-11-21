# 📚 Codeforces Analyzer - Complete Team Documentation

## 🎯 Table of Contents
1. [Project Overview](#project-overview)
2. [Tech Stack Explained](#tech-stack-explained)
3. [Project Structure](#project-structure)
4. [How Everything Works](#how-everything-works)
5. [Component Breakdown](#component-breakdown)
6. [Key Features Explained](#key-features-explained)
7. [Code Concepts](#code-concepts)
8. [Common Tasks](#common-tasks)

---

## 📖 Project Overview

### What is this project?
This is a **Codeforces Analyzer** web application that helps students visualize their competitive programming journey. It shows:
- Student profiles
- Codeforces statistics
- Problem-solving patterns
- Performance analytics with beautiful charts

### Why was it built?
Codeforces doesn't preserve complete history of your progress. Our analyzer fetches data from Codeforces API and creates beautiful visualizations to track growth over time.

---

## 🛠️ Tech Stack Explained

### 1. **React** (Frontend Framework)
**What it is:** A JavaScript library for building user interfaces.

**Why we use it:** 
- Makes it easy to create interactive UIs
- Component-based architecture (reusable pieces)
- Fast and efficient updates to the page

**Example:**
```tsx
// A simple React component
function Greeting() {
  return <h1>Hello, World!</h1>;
}
```

### 2. **TypeScript** (Programming Language)
**What it is:** JavaScript with types (like saying "this variable must be a number").

**Why we use it:**
- Catches errors before running the code
- Better code completion in editors
- Makes code more reliable

**Example:**
```tsx
// TypeScript ensures 'name' is always a string
function greet(name: string) {
  return `Hello, ${name}!`;
}

greet("John");  // ✅ Works
greet(123);     // ❌ Error: number is not a string
```

### 3. **Vite** (Build Tool)
**What it is:** A tool that bundles your code and runs a development server.

**Why we use it:**
- Super fast development server
- Hot reload (changes appear instantly)
- Optimizes code for production

**Commands:**
```bash
npm run dev      # Start development server
npm run build    # Build for production
```

### 4. **Tailwind CSS** (Styling Framework)
**What it is:** A utility-first CSS framework.

**Why we use it:**
- Write styles directly in HTML/JSX
- No need to write separate CSS files
- Consistent design system

**Example:**
```tsx
// Instead of writing CSS, use classes
<button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
  Click Me
</button>
```

### 5. **Radix UI** (Component Library)
**What it is:** Unstyled, accessible UI components.

**Why we use it:**
- Handles complex UI logic (modals, dropdowns, etc.)
- Fully accessible (keyboard navigation, screen readers)
- We style them with Tailwind

**Example:**
```tsx
import { Dialog } from "radix-ui";

<Dialog.Root>
  <Dialog.Trigger>Open</Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Title>My Dialog</Dialog.Title>
    <p>Content here</p>
  </Dialog.Content>
</Dialog.Root>
```

### 6. **Framer Motion** (Animation Library)
**What it is:** A library for creating smooth animations.

**Why we use it:**
- Makes the UI feel alive and professional
- Easy to add entrance/exit animations
- Gesture support (drag, hover, tap)

**Example:**
```tsx
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  I fade in and slide up!
</motion.div>
```

### 7. **React Router** (Navigation)
**What it is:** Handles navigation between pages without page reload.

**Why we use it:**
- Creates a single-page application (SPA)
- Fast navigation (no full page reload)
- URL-based routing

**Example:**
```tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/students" element={<Students />} />
  </Routes>
</BrowserRouter>
```

### 8. **Tanstack Query** (Data Fetching)
**What it is:** A library for fetching, caching, and updating data.

**Why we use it:**
- Automatic caching (faster app)
- Handles loading and error states
- Automatic refetching

### 9. **Recharts** (Charts Library)
**What it is:** A charting library built with React.

**Why we use it:**
- Beautiful, responsive charts
- Easy to customize
- Works well with React

**Example:**
```tsx
import { LineChart, Line, XAxis, YAxis } from "recharts";

const data = [
  { month: "Jan", rating: 1200 },
  { month: "Feb", rating: 1350 },
];

<LineChart data={data}>
  <XAxis dataKey="month" />
  <YAxis />
  <Line dataKey="rating" stroke="#8884d8" />
</LineChart>
```

### 10. **Spline** (3D Graphics)
**What it is:** A 3D design tool and React component.

**Why we use it:**
- Adds the 3D Pixie character
- Interactive 3D scenes
- Lightweight and performant

---

## 📁 Project Structure

```
waves-growth-visualizer-main/
│
├── public/                    # Static files (images, fonts, etc.)
│   ├── students/             # Student photos
│   └── placeholder.svg       # Placeholder images
│
├── src/                      # Source code
│   ├── components/           # Reusable UI components
│   │   ├── ui/              # Base UI components (buttons, cards, etc.)
│   │   ├── Navbar.tsx       # Navigation bar
│   │   ├── Chatbot.tsx      # AI chatbot (Pixie)
│   │   └── ...
│   │
│   ├── pages/               # Page components
│   │   ├── Home.tsx         # Landing page
│   │   ├── Students.tsx     # Student listing page
│   │   ├── Analyzer.tsx     # Codeforces analysis page
│   │   └── About.tsx        # About page
│   │
│   ├── lib/                 # Utility functions
│   │   └── utils.ts         # Helper functions
│   │
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
│
├── package.json             # Project dependencies
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── vite.config.ts           # Vite configuration
```

---

## ⚙️ How Everything Works

### Application Flow

```
1. User opens website
   ↓
2. main.tsx renders App.tsx
   ↓
3. App.tsx sets up:
   - Theme (dark/light mode)
   - Router (navigation)
   - Query client (data fetching)
   ↓
4. Router shows the correct page based on URL:
   - / → Home page
   - /students → Students page
   - /analyzer → Analyzer page
   - /about → About page
   ↓
5. Each page renders its components
   ↓
6. Components fetch data (if needed) and display UI
```

### Data Flow Example (Analyzer Page)

```
1. User enters Codeforces username
   ↓
2. Click "Analyze" button
   ↓
3. fetchUserData() function runs
   ↓
4. Makes API call to Codeforces:
   - https://codeforces.com/api/user.info?handles=username
   - https://codeforces.com/api/user.status?handle=username
   ↓
5. Receives JSON data
   ↓
6. Processes data (calculate stats, group by tags, etc.)
   ↓
7. Updates state (userInfo, submissions)
   ↓
8. React re-renders with new data
   ↓
9. Charts and stats display on screen
```

---

## 🧩 Component Breakdown

### 1. **Navbar.tsx** (Navigation Bar)

**Purpose:** Top navigation menu that appears on all pages.

**Key Features:**
- Logo and brand name
- Navigation links (Home, Students, About)
- Dark mode toggle
- External analyzer links dropdown
- Mobile responsive menu

**How it works:**
```tsx
// 1. Track scroll position
const [scrolled, setScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 20);
  };
  window.addEventListener("scroll", handleScroll);
}, []);

// 2. Change navbar style when scrolled
className={scrolled ? "bg-background/80 backdrop-blur-lg" : "bg-transparent"}

// 3. Show active link
{location.pathname === link.path && (
  <motion.div className="absolute -bottom-1 h-0.5 bg-gradient-primary" />
)}
```

**Key Concepts:**
- **useState:** Stores whether navbar is scrolled
- **useEffect:** Runs code when component mounts (adds scroll listener)
- **useLocation:** Gets current URL path
- **Conditional rendering:** Shows different styles based on state

---

### 2. **Chatbot.tsx** (AI Assistant - Pixie)

**Purpose:** Interactive AI chatbot that helps users understand the analyzer.

**Key Features:**
- 3D character (Pixie) using Spline
- Voice input (speech recognition)
- Voice output (text-to-speech) - **FEMALE VOICE ONLY**
- Chat interface with quick actions
- Context-aware responses

**How Voice Works:**

```tsx
// 1. Speech Recognition (Voice Input)
const recognitionRef = useRef<any>(null);

// Initialize speech recognition
const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
recognitionRef.current = new SpeechRecognition();
recognitionRef.current.lang = 'en-US';

// When user speaks
recognitionRef.current.onresult = (event) => {
  const transcript = event.results[0][0].transcript;
  setInputValue(transcript); // Put spoken text in input field
};

// 2. Text-to-Speech (Voice Output) - FEMALE VOICE ONLY
const speakText = (text: string) => {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.pitch = 1.2; // Higher pitch for female voice
  
  // Get all available voices
  const voices = window.speechSynthesis.getVoices();
  
  // Find ONLY female voices (filter out male voices)
  const femaleVoice = voices.find(voice => 
    (voice.name.includes('female') || 
     voice.name.includes('Samantha') ||
     voice.name.includes('Zira')) &&
    !voice.name.includes('male') // Exclude male voices
  );
  
  if (femaleVoice) {
    utterance.voice = femaleVoice;
  }
  
  window.speechSynthesis.speak(utterance);
};
```

**Bot Response Logic:**
```tsx
const getBotResponse = (query: string): string => {
  // Check what user asked about
  if (query.includes("profile")) {
    return "To view student profiles, click on 'Students'...";
  } else if (query.includes("codeforces")) {
    return "The Codeforces Analyzer is a powerful tool...";
  }
  // ... more conditions
};
```

**Key Concepts:**
- **useRef:** Stores speech recognition object
- **Web Speech API:** Browser API for voice
- **Conditional logic:** Different responses based on user query
- **sessionStorage:** Remembers if intro was played

---

### 3. **Students.tsx** (Student Listing Page)

**Purpose:** Shows all students in a grid with search functionality.

**Key Features:**
- Student cards with photos
- Search by name, roll number, or class
- Create custom student cards
- Delete custom students
- Verification modal before viewing analyzer

**How Search Works:**
```tsx
// 1. Store search query
const [searchQuery, setSearchQuery] = useState("");

// 2. Filter students based on query
const filteredStudents = useMemo(() => {
  if (!searchQuery.trim()) return allStudents;
  
  const query = searchQuery.toLowerCase();
  return allStudents.filter(student => 
    student.name.toLowerCase().includes(query) ||
    student.serialNo.includes(query) ||
    student.className.toLowerCase().includes(query)
  );
}, [searchQuery, allStudents]);

// 3. Display filtered students
{filteredStudents.map((student) => (
  <StudentCard {...student} />
))}
```

**How Custom Students Work:**
```tsx
// 1. Load from localStorage on mount
useEffect(() => {
  const stored = localStorage.getItem("customStudents");
  if (stored) {
    setCustomStudents(JSON.parse(stored));
  }
}, []);

// 2. Save to localStorage when created
const saveStudent = (student) => {
  const students = [...customStudents, student];
  localStorage.setItem("customStudents", JSON.stringify(students));
  setCustomStudents(students);
};

// 3. Combine with default students
const allStudents = [...studentsData, ...customStudents];
```

**Key Concepts:**
- **useMemo:** Optimizes filtering (only recalculates when needed)
- **localStorage:** Browser storage that persists data
- **Array methods:** filter(), map(), includes()
- **JSON:** Convert objects to strings and back

---

### 4. **Analyzer.tsx** (Codeforces Analysis Page)

**Purpose:** Main analysis page showing Codeforces statistics and charts.

**Key Features:**
- Search for any Codeforces user
- Profile information display
- Statistics cards (rating, problems solved, success rate)
- Multiple chart types (pie, bar, line)
- Activity heatmap
- Recent submissions list
- Dark/light mode toggle
- Beginner-friendly guides

**How Data Fetching Works:**

```tsx
const fetchUserData = async (handle: string) => {
  setLoading(true);
  
  try {
    // 1. Fetch user info
    const userResponse = await fetch(
      `https://codeforces.com/api/user.info?handles=${handle}`
    );
    const userData = await userResponse.json();
    
    if (userData.status !== "OK") {
      throw new Error("User not found");
    }
    
    setUserInfo(userData.result[0]);
    
    // 2. Fetch submissions
    const submissionsResponse = await fetch(
      `https://codeforces.com/api/user.status?handle=${handle}&from=1&count=1000`
    );
    const submissionsData = await submissionsResponse.json();
    
    if (submissionsData.status === "OK") {
      setSubmissions(submissionsData.result);
    }
  } catch (err) {
    setError("Failed to fetch user data");
  } finally {
    setLoading(false);
  }
};
```

**How Statistics are Calculated:**

```tsx
// 1. Get accepted submissions
const getAcceptedSubmissions = () => {
  return submissions.filter(s => s.verdict === "OK");
};

// 2. Count unique problems
const getUniqueProblems = () => {
  const problems = new Set();
  getAcceptedSubmissions().forEach(s => {
    problems.add(`${s.contestId}-${s.problem.name}`);
  });
  return problems.size;
};

// 3. Calculate success rate
const successRate = Math.round(
  (accepted.length / submissions.length) * 100
);

// 4. Group by difficulty
const difficultyDistribution = useMemo(() => {
  const difficulties = {};
  getAcceptedSubmissions().forEach(s => {
    if (s.problem.rating) {
      const range = Math.floor(s.problem.rating / 200) * 200;
      const key = `${range}-${range + 199}`;
      difficulties[key] = (difficulties[key] || 0) + 1;
    }
  });
  return Object.entries(difficulties)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => parseInt(a.name) - parseInt(b.name));
}, [submissions]);
```

**How Charts Work:**

```tsx
// Pie Chart (Verdict Distribution)
<PieChart>
  <Pie
    data={verdictDistribution}  // Array of {name, value}
    dataKey="value"              // Which property to use for size
    label={({ name, percent }) => 
      `${name}: ${(percent * 100).toFixed(0)}%`
    }
  >
    {verdictDistribution.map((entry, index) => (
      <Cell fill={VERDICT_COLORS[entry.name]} />
    ))}
  </Pie>
</PieChart>

// Bar Chart (Difficulty Distribution)
<BarChart data={difficultyDistribution}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Bar dataKey="value" fill="#6762fc" />
</BarChart>
```

**Key Concepts:**
- **async/await:** Handle asynchronous operations
- **try/catch:** Error handling
- **useMemo:** Optimize expensive calculations
- **Set:** Store unique values
- **Object.entries():** Convert object to array
- **Array methods:** filter(), map(), sort(), reduce()

---

## 🎨 Key Features Explained

### 1. **Dark Mode**

**How it works:**
```tsx
import { useTheme } from "next-themes";

const { theme, setTheme } = useTheme();

// Toggle theme
<button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
  {theme === "dark" ? <Sun /> : <Moon />}
</button>
```

**Behind the scenes:**
- `next-themes` adds a class to `<html>` tag
- Tailwind CSS has `dark:` variants
- Example: `className="bg-white dark:bg-gray-900"`

### 2. **Animations**

**Entrance animations:**
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}     // Start state
  animate={{ opacity: 1, y: 0 }}      // End state
  transition={{ duration: 0.5 }}      // How long
>
  Content
</motion.div>
```

**Hover animations:**
```tsx
<motion.button
  whileHover={{ scale: 1.05 }}        // Grow on hover
  whileTap={{ scale: 0.95 }}          // Shrink on click
>
  Click me
</motion.button>
```

### 3. **Responsive Design**

**Tailwind breakpoints:**
```tsx
<div className="
  text-sm          // Mobile (default)
  sm:text-base     // Small screens (640px+)
  md:text-lg       // Medium screens (768px+)
  lg:text-xl       // Large screens (1024px+)
  xl:text-2xl      // Extra large (1280px+)
">
  Responsive text
</div>
```

### 4. **Form Handling**

```tsx
const [inputValue, setInputValue] = useState("");

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();  // Prevent page reload
  // Do something with inputValue
};

<form onSubmit={handleSubmit}>
  <input
    value={inputValue}
    onChange={(e) => setInputValue(e.target.value)}
  />
  <button type="submit">Submit</button>
</form>
```

---

## 💡 Code Concepts

### 1. **React Hooks**

**useState** - Store component data
```tsx
const [count, setCount] = useState(0);

// Update state
setCount(count + 1);
setCount(prev => prev + 1);  // Using previous value
```

**useEffect** - Run code when component mounts/updates
```tsx
useEffect(() => {
  // Runs after component renders
  console.log("Component mounted");
  
  return () => {
    // Cleanup (runs before component unmounts)
    console.log("Component will unmount");
  };
}, []);  // Empty array = run once on mount
```

**useRef** - Store mutable value that doesn't cause re-render
```tsx
const inputRef = useRef<HTMLInputElement>(null);

// Access DOM element
inputRef.current?.focus();
```

**useMemo** - Optimize expensive calculations
```tsx
const expensiveValue = useMemo(() => {
  // Only recalculates when dependencies change
  return someExpensiveCalculation(data);
}, [data]);
```

### 2. **TypeScript Interfaces**

```tsx
// Define shape of data
interface Student {
  id: string;
  name: string;
  serialNo: string;
  className: string;
  photo?: string;  // ? means optional
}

// Use interface
const student: Student = {
  id: "1",
  name: "John Doe",
  serialNo: "001",
  className: "CS-4A"
};
```

### 3. **Conditional Rendering**

```tsx
// Method 1: && operator
{isLoading && <Spinner />}

// Method 2: Ternary operator
{isLoading ? <Spinner /> : <Content />}

// Method 3: If statement
{(() => {
  if (isLoading) return <Spinner />;
  if (error) return <Error />;
  return <Content />;
})()}
```

### 4. **Array Methods**

```tsx
const numbers = [1, 2, 3, 4, 5];

// map - Transform each item
const doubled = numbers.map(n => n * 2);  // [2, 4, 6, 8, 10]

// filter - Keep items that match condition
const evens = numbers.filter(n => n % 2 === 0);  // [2, 4]

// find - Get first item that matches
const firstEven = numbers.find(n => n % 2 === 0);  // 2

// reduce - Combine all items into one value
const sum = numbers.reduce((total, n) => total + n, 0);  // 15

// sort - Arrange items
const sorted = numbers.sort((a, b) => b - a);  // [5, 4, 3, 2, 1]
```

### 5. **Async/Await**

```tsx
// Old way (callbacks)
fetch(url)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

// New way (async/await)
const fetchData = async () => {
  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
};
```

---

## 🔧 Common Tasks

### Task 1: Add a New Page

```tsx
// 1. Create page component (src/pages/NewPage.tsx)
const NewPage = () => {
  return (
    <div className="min-h-screen pt-20">
      <h1>New Page</h1>
    </div>
  );
};

export default NewPage;

// 2. Add route in App.tsx
import NewPage from "./pages/NewPage";

<Routes>
  <Route path="/new" element={<NewPage />} />
</Routes>

// 3. Add link in Navbar.tsx
const navLinks = [
  { name: "New Page", path: "/new" }
];
```

### Task 2: Add a New Component

```tsx
// 1. Create component file (src/components/MyComponent.tsx)
interface MyComponentProps {
  title: string;
  count: number;
}

const MyComponent = ({ title, count }: MyComponentProps) => {
  return (
    <div className="p-4 bg-white rounded-lg">
      <h2>{title}</h2>
      <p>Count: {count}</p>
    </div>
  );
};

export default MyComponent;

// 2. Use in another component
import MyComponent from "@/components/MyComponent";

<MyComponent title="Hello" count={5} />
```

### Task 3: Fetch Data from API

```tsx
const [data, setData] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

const fetchData = async () => {
  setLoading(true);
  setError("");
  
  try {
    const response = await fetch("https://api.example.com/data");
    
    if (!response.ok) {
      throw new Error("Failed to fetch");
    }
    
    const json = await response.json();
    setData(json);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

// Call on mount
useEffect(() => {
  fetchData();
}, []);
```

### Task 4: Add a Form

```tsx
const [formData, setFormData] = useState({
  name: "",
  email: ""
});

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  console.log("Form data:", formData);
  // Send to API, etc.
};

<form onSubmit={handleSubmit}>
  <input
    name="name"
    value={formData.name}
    onChange={handleChange}
    placeholder="Name"
  />
  <input
    name="email"
    value={formData.email}
    onChange={handleChange}
    placeholder="Email"
  />
  <button type="submit">Submit</button>
</form>
```

### Task 5: Add Local Storage

```tsx
// Save to localStorage
const saveData = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// Load from localStorage
const loadData = (key: string) => {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : null;
};

// Example usage
const [favorites, setFavorites] = useState([]);

// Load on mount
useEffect(() => {
  const saved = loadData("favorites");
  if (saved) {
    setFavorites(saved);
  }
}, []);

// Save when changed
useEffect(() => {
  saveData("favorites", favorites);
}, [favorites]);
```

---

## 🐛 Common Issues and Solutions

### Issue 1: "Module not found"
**Solution:** Install the package
```bash
npm install package-name
```

### Issue 2: "Cannot find name 'React'"
**Solution:** Don't import React in TypeScript files (it's automatic)
```tsx
// ❌ Don't do this
import React from 'react';

// ✅ Do this
import { useState } from 'react';
```

### Issue 3: Dark mode not working
**Solution:** Check if `dark:` classes are used
```tsx
// ❌ Won't change in dark mode
<div className="bg-white">

// ✅ Will change in dark mode
<div className="bg-white dark:bg-gray-900">
```

### Issue 4: State not updating
**Solution:** Never mutate state directly
```tsx
// ❌ Don't do this
students.push(newStudent);
setStudents(students);

// ✅ Do this
setStudents([...students, newStudent]);
```

### Issue 5: Infinite re-renders
**Solution:** Add dependencies to useEffect
```tsx
// ❌ Runs forever
useEffect(() => {
  setCount(count + 1);
});

// ✅ Runs once
useEffect(() => {
  setCount(count + 1);
}, []);  // Empty array
```

---

## 📝 Best Practices

1. **Component Organization**
   - One component per file
   - Use descriptive names
   - Keep components small and focused

2. **State Management**
   - Keep state as close to where it's used as possible
   - Lift state up only when needed
   - Use localStorage for persistence

3. **Styling**
   - Use Tailwind classes consistently
   - Create reusable components for repeated styles
   - Use dark mode variants

4. **Performance**
   - Use `useMemo` for expensive calculations
   - Use `React.memo` for components that don't change often
   - Lazy load images and components

5. **Code Quality**
   - Write TypeScript types for all props
   - Add comments for complex logic
   - Use meaningful variable names
   - Keep functions small and focused

---



## 📚 Learning Resources

### For Beginners:
1. **React:** https://react.dev/learn
2. **TypeScript:** https://www.typescriptlang.org/docs/handbook/intro.html
3. **Tailwind CSS:** https://tailwindcss.com/docs
4. **JavaScript:** https://javascript.info/

### For Practice:
1. **freeCodeCamp:** https://www.freecodecamp.org/
2. **Codecademy:** https://www.codecademy.com/
3. **Scrimba:** https://scrimba.com/

---

## 🎓 Glossary

- **Component:** Reusable piece of UI (like a button, card, etc.)
- **Props:** Data passed to a component (like function parameters)
- **State:** Data that can change over time
- **Hook:** Special function that lets you use React features
- **API:** Interface to get data from a server
- **Async:** Code that doesn't block (waits for something)
- **JSON:** Format for storing/sending data
- **DOM:** The HTML structure of the page
- **CSS:** Styling language for making things look good
- **TypeScript:** JavaScript with type checking


---

