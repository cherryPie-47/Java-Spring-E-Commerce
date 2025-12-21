import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";
import { FaCheck } from "react-icons/fa";

function SelectTextField({ id, label, select, setSelect, lists, className }) {
	return (
		<Listbox value={select} onChange={setSelect}>
			<div className="flex flex-col w-full gap-2">
				<label
					htmlFor={id}
					className={`${className ? className : ""} font-semibold text-sm text-slate-800`}
				>
					{label}
				</label>

				<div className="relative">
					<ListboxButton className="relative w-full bg-white text-slate-800 text-md sm:leading-6 rounded-md border border-slate-700 cursor-pointer py-2">
						<span className="block truncate ps-2">{select?.name}</span>
					</ListboxButton>
					<ListboxOptions
						transition
						className="absolute z-10 max-h-60 w-full overflow-auto bg-white text-base rounded-md shadow-lg ring-1 ring-opacity-5 ring-black focus:outline-hidden py-1"
					>
						{lists?.map((item) => (
							<ListboxOption
								key={item.id}
								value={item}
								className="group relative text-slate-800 py-2 pl-3 pr-9 data-focus:bg-blue-500 cursor-pointer data-focus:text-white"
							>
								<span className="block truncate font-semibold group-data-selected:font-semibold">
									{item.name}
								</span>

								<span className="absolute inset-y-0 right-0 flex items-center text-blue-500 pr-4 group-data-focus:text-white [.group:not([data-selected])_&]:hidden">
									<FaCheck className="text-xl" />
								</span>
							</ListboxOption>
						))}
					</ListboxOptions>
				</div>
			</div>
		</Listbox>
	);
}

export default SelectTextField;
