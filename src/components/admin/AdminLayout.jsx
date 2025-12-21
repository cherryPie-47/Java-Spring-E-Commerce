import { useState } from "react";
import SideBar from "../shared/SideBar";
import {
	Description,
	Dialog,
	DialogBackdrop,
	DialogPanel,
	DialogTitle,
	Transition,
	TransitionChild,
} from "@headlessui/react";
import { RxCross1 } from "react-icons/rx";
import { Outlet } from "react-router-dom";
import { FaBars } from "react-icons/fa";

function AdminLayout() {
	const [isSideBarOpen, setIsSideBarOpen] = useState(false);

	return (
		<div>
			<Dialog
				open={isSideBarOpen}
				onClose={() => setIsSideBarOpen(false)}
				className="relative z-50 xl:hidden"
			>
				<DialogBackdrop
					transition
					className="fixed inset-0 bg-gray-900/80 transition-opacity ease-linear data-closed:opacity-0"
				/>
				<div className="fixed inset-0 flex justify-start">
					<DialogPanel
						transition
						className="relative flex flex-1 w-full max-w-xs transform transition duration-300 ease-in-out data-closed:-translate-x-full"
					>
						<Transition>
							<div className="absolute right-0 top-0 w-16 justify-center data-closed:opacity-0 pt-5">
								<button
									type="button"
									onClick={() => {
										setIsSideBarOpen(false);
									}}
									className="-m-2.5 p-2.5"
								>
									<span className="sr-only">Close Sidebar</span>
									<RxCross1 className="text-white text-2xl" />
								</button>
							</div>
						</Transition>
						<SideBar />
					</DialogPanel>
				</div>
			</Dialog>

			<div className="hidden xl:fixed xl:flex xl:flex-col xl:w-64 xl:inset-y-0 xl:z-50">
				<SideBar />
			</div>

			<div className="xl:pl-72">
				<button type="button" onClick={() => setIsSideBarOpen(true)} className="xl:hidden -m-2.5 p-4">
					<span className="sr-only">Open Sidebar</span>
					<FaBars className="text-slate-800 text-2xl" />
				</button>

				<main>
					<div className="p-4 sm:p-6 xl:p-8">
						<Outlet />
					</div>
				</main>
			</div>
		</div>
	);
}

export default AdminLayout;
