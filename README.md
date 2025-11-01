## 📡 React + Vite + Axios: Async Data Fetching with Delay

## 🧠 Project Overview
This project demonstrates how to fetch data asynchronously in a React app using the useEffect hook and the axios library. The component fetches post data from a public API (jsonplaceholder.typicode.com) with a simulated 2-second delay to clearly show the loading state. It also supports dynamic refetching when the id parameter changes.

## 🚀 Technologies Used
- React 19
- Vite
- Axios
- JavaScript (ES6+)

## 📁 Project Structure
my-react-app/
├── src/
│   ├── components/
│   │   └── DataFetcher.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── README.md
└── ...



## ⚙️ Installation & Setup
- Clone the repository:
git clone https://github.com/your-username/my-react-app.git
cd my-react-app


- Install dependencies:
npm install


- Start the development server:
npm run dev


- Open in your browser:
http://localhost:5173



## 🧪 Features
- ✅ Fetches post data from a real API
- ⏳ Shows a loading message with a 2-second delay
- 🔁 Refetches data when the id changes
- ❌ Displays an error message if the request fails
- 🧼 Clean and modular component structure

## 🧩 Component Behavior
- Initially loads post with id = 1
- User can change the post ID via input
- Component automatically refetches data for the new ID
- Displays one of three states:
- ⏳ Loading data (2 sec)...
- ❌ Failed to fetch data
- or the post’s title and body

## 📌 Notes
- The 2-second delay is implemented using setTimeout inside an async function
- axios is used for HTTP requests
- useEffect tracks changes to the id prop and triggers refetching
- The component uses useState to manage loading, error, and data states