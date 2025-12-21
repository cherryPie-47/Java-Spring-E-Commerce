import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { FaExclamationTriangle, FaTimes } from "react-icons/fa";

function DeleteModal({ isOpen, setOpen, handleDelete, loader, title = "" }) {
	const close = () => {
		setOpen(false);
	};
	return (
		<Dialog open={isOpen} onClose={close} className="relative z-10">
			<DialogBackdrop className="fixed inset-0 bg-gray-500/75 transition-opacity duration-500 ease-in-out data-closed:opacity-0" />

			<div className="fixed inset-0 z-10 w-screen overflow-y-auto">
				<div className="flex min-h-full items-end sm:items-center justify-center text-center p-4 sm:p-0">
					<DialogPanel
						transition
						className="relative sm:w-full sm:max-w-lg overflow-hidden bg-white text-left shadow-xl transform transition-all rounded-lg px-4 pb-4 pt-5 sm:p-6 sm:my-8 data-closed:translate-y-4 data-closed:sm:translate-y-0 data-closed:opacity-0 data-enter:duration-300 data-leave:duration-200 data-enter:ease-out data-leave:ease-in data-closed:sm:scale-95"
					>
						<div className="absolute right-0 top-0 sm:block hidden pr-4 pt-4">
							<button
								disabled={loader}
								type="button"
								onClick={close}
								className="bg-white text-slate-400 hover:text-slate-500 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 rounded-md"
							>
								<span className="sr-only">Close</span>
								<FaTimes className="h-6 w-6" />
							</button>
						</div>

						<div className="sm:flex sm:items-start">
							<div className="flex shrink-0 h-12 w-12 sm:h-10 sm:w-10 items-center justify-center bg-rose-100 rounded-full mx-auto sm:mx-0">
								<FaExclamationTriangle className="text-rose-600" />
							</div>

							<div className="mt-3 text-center sm:text-left sm:ml-4 sm:mt-0">
								<DialogTitle
									as="h3"
									className="text-base font-semibold text-slate-700 font-metropolis leading-6"
								>
									{title}
								</DialogTitle>

								<div className="mt-2">
									<p className="text-sm text-slate-600 font-metropolis">Are you sure you want to delete?</p>
								</div>
							</div>
						</div>

						<div className="sm:flex sm:flex-row-reverse mt-5 sm:mt-4">
							<button
								disabled={loader}
								type="button"
								onClick={handleDelete}
								className="inline-flex w-full sm:w-auto justify-center bg-rose-500 hover:bg-rose-600 text-sm font-semibold text-white cursor-pointer rounded-md shadow-sm  px-3 py-2 sm:ml-3"
							>
								{loader ? "Loading..." : "Delete"}
							</button>

							<button
								disabled={loader}
								type="button"
								onClick={close}
								className="inline-flex w-full sm:w-auto justify-center bg-white hover:bg-slate-100 text-sm font-semibold text-slate-800 cursor-pointer rounded-md shadow-sm ring-1 ring-inset ring-slate-300 px-3 py-2 mt-3 sm:mt-0"
							>
								Cancel
							</button>
						</div>
					</DialogPanel>
				</div>
			</div>
		</Dialog>
	);
}

export default DeleteModal;
