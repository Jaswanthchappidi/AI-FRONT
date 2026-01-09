// import React from "react";
// import ReactDOM from "react-dom/client";
// import { ClerkProvider } from "@clerk/clerk-react";
// import App from "./App";
// import "./index.css";

// // Get from your environment variable
// const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

// // Check if key is available
// if (!PUBLISHABLE_KEY) {
//   throw new Error("Missing Clerk Publishable Key. Please add VITE_CLERK_PUBLISHABLE_KEY to your .env file");
// }

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <ClerkProvider 
//       publishableKey={PUBLISHABLE_KEY}
//       appearance={{
//         baseTheme: undefined, // Use default Clerk theme
//         variables: {
//           colorPrimary: "#1976d2", // Match your Material UI theme
//         },
//         elements: {
//           formButtonPrimary: {
//             backgroundColor: "#1976d2",
//             "&:hover": { backgroundColor: "#1565c0" }
//           }
//         }
//       }}
//     >
//       <App />
//     </ClerkProvider>
//   </React.StrictMode>
// );
import React from "react";
import ReactDOM from "react-dom/client";
import { ClerkProvider } from "@clerk/clerk-react";
import App from "./App";
import "./index.css";

// Get Clerk key from environment
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  console.error("Missing Clerk Publishable Key");
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ClerkProvider 
      publishableKey={PUBLISHABLE_KEY}
      appearance={{
        variables: {
          colorPrimary: "#1976d2",
        },
      }}
    >
      <App />
    </ClerkProvider>
  </React.StrictMode>
);