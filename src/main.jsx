import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { QueryClient, QueryClientProvider} from "@tanstack/react-query";

const queryClient = new QueryClient()

import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>

    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          borderRadius: "10px",
        },
      }}
    />

  </React.StrictMode>
);