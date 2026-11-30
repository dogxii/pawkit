import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import "./index.css";

// A tab left open across a deploy asks for chunks that no longer exist: reload once.
window.addEventListener("vite:preloadError", () => {
	if (sessionStorage.getItem("pk-reloaded")) return;
	sessionStorage.setItem("pk-reloaded", "1");
	location.reload();
});
window.addEventListener("load", () => sessionStorage.removeItem("pk-reloaded"));

const root = document.getElementById("root");
if (root)
	createRoot(root).render(
		<StrictMode>
			<BrowserRouter>
				<App />
			</BrowserRouter>
		</StrictMode>,
	);
