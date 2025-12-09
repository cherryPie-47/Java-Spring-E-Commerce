import { Description, Dialog, DialogPanel, DialogTitle, DialogBackdrop } from "@headlessui/react";
import { FaTimes } from "react-icons/fa";

function AddressInfoModal({ isOpen, setOpen, children }) {
	function open() {
		setOpen(true);
	}
	function close() {
		setOpen(false);
	}

	return (
		<>
			<Dialog open={isOpen} onClose={close} className="relative z-10">
				<DialogBackdrop className="fixed inset-0 bg-gray-500/50 transition-opacity" />
				<div className="fixed inset-0 flex w-screen items-center justify-center p-4">
					<DialogPanel className="relative w-full max-w-xl min-w-xl bg-white overflow-hidden rounded-lg shadow-xl transition-all space-y-4">
						<div className="px-10 pt-6 pb-4">
							<div className="px-6 py-6">{children}</div>

							<div className="flex absolute justify-end py-4 gap-4 right-4 top-2">
								<button
									onClick={close}
									className="px-4 py-2 text-sm font-semibold text-slate-700 hover:cursor-pointer transition-color transform duration-200"
								>
									<FaTimes className="text-slate-700" size={20} />
								</button>
							</div>
						</div>
					</DialogPanel>
				</div>
			</Dialog>
		</>
	);
}

export default AddressInfoModal;
