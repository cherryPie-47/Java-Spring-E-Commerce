import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { RxCross1 } from "react-icons/rx";

function Modal({ isOpen, setOpen, children, title = "" }) {
	const close = () => {
		setOpen(false);
	};
	return (
		<div>
			<Dialog open={isOpen} onClose={close} className="relative z-10">
				<DialogBackdrop className="fixed inset-0 bg-gray-500/75 transition-opacity duration-500 ease-in-out data-closed:opacity-0" />

				<div className="fixed inset-0 overflow-hidden">
					<div className="absolute inset-0 overflow-hidden">
						<div className="pointer-events-none fixed flex inset-y-0 right-0 max-w-full pl-10">
							<DialogPanel
								transition
								className="pointer-events-auto relative w-screen max-w-[800px] transform transition duration-400 sm:duration-500 ease-in-out data-closed:translate-x-full"
							>
								<div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
									<div className="px-4 sm:px-6">
										<DialogTitle className="text-base font-semibold leading-6 text-slate-800">
											Panel Title
										</DialogTitle>
									</div>

									<div className="relative flex-1 p-8 mt-6">
										<div className="flex justify-between border-b border-slate-300 pb-4">
											<h1 className="font-montserrat font-bold text-slate-800 text-2xl pt-4">{title}</h1>
											<button onClick={close} className="text-slate-700 text-3xl cursor-pointer mt-2">
												<RxCross1 />
											</button>
										</div>

										{children}
									</div>
								</div>
							</DialogPanel>
						</div>
					</div>
				</div>
			</Dialog>
		</div>
	);
}

export default Modal;
