import { FaExclamationTriangle } from "react-icons/fa";

function ErrorPage({ message }) {
	return (
		<div className="flex flex-col items-center justify-center px-6 py-14">
			<FaExclamationTriangle size={48} className="text-rose-500 mb-4" />
			<p className="text-4xl text-slate-600 text-center mb-6">
				{message ? message : "An unexpected error has occured"}
			</p>
		</div>
	);
}

export default ErrorPage;
