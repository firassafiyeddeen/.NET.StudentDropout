import type React from "react";
import { createFileRoute } from "@tanstack/react-router";
import {ToastContainer} from "react-toastify";
import Home from "@/components/custom/Home.tsx";

const App: React.FC = () => {
	return (
		<>
			<ToastContainer
				position="top-center"
				autoClose={5000}
				theme="colored"
			/>
			<Home/>
		</>
	);
};

export const Route = createFileRoute("/")({
	component: App,
});
