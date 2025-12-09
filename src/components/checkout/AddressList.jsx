import { FaBuilding, FaCheckCircle, FaEdit, FaStreetView, FaTrash } from "react-icons/fa";
import { MdLocationCity, MdPinDrop, MdPublic } from "react-icons/md";
import { useDispatch } from "react-redux";
import { selectUserAddress } from "../../store/actions";
import toast from "react-hot-toast";

function AddressList({
	addresses,
	selectedAddress,
	setOpenAddressModal,
	setOpenDeleteConfirmModal,
}) {
	const dispatch = useDispatch();

	// const handleAddressSelection = (address) => {
	// 	setSelectedAddress(address.addressId);
	// };

	// const handleOnEditButton = (address) => {
	// 	setSelectedAddress(address);
	// 	setOpenAddressModal(true);
	// };

	// const handleOnDeleteButton = (address) => {
	// 	setSelectedAddress(address);
	// };

	const handleAddressSelection = (address) => {
		dispatch(selectUserAddress(address));
	};
	const handleOnEditButton = (address) => {
		dispatch(selectUserAddress(address));
		setOpenAddressModal(true);
	};
	const handleOnDeleteButton = (address) => {
		// dispatch(deleteUserAddress(address?.addressId, toast)); // For non-confirmation delete
		dispatch(selectUserAddress(address));
		setOpenDeleteConfirmModal(true);
	};

	return (
		<div className="space-y-4">
			{addresses.map((address) => (
				<div
					key={address.addressId}
					onClick={() => handleAddressSelection(address)}
					className={`relative border border-slate-300 rounded-md cursor-pointer p-4 ${
						selectedAddress?.addressId === address.addressId ? "bg-green-100" : "bg-white"
					}`}
				>
					<div className="flex items-start">
						<div className="space-y-1">
							<div className="flex items-center">
								<FaBuilding size={14} className="mr-2 text-gray-600" />
								<p className="font-semibold">{address.building}</p>
								{selectedAddress?.addressId === address.addressId && (
									<FaCheckCircle className="text-green-500 ml-2" />
								)}
							</div>

							<div className="flex items-center">
								<FaStreetView size={17} className="mr-2 text-gray-600" />
								<p className="font-normal">{address.street}</p>
							</div>

							<div className="flex items-center">
								<MdLocationCity size={17} className="mr-2 text-gray-600" />
								<p className="font-normal">{address.state}</p>
							</div>

							<div className="flex items-center">
								<MdPinDrop size={17} className="mr-2 text-gray-600" />
								<p className="font-normal">{address.zipcode}</p>
							</div>

							<div className="flex items-center">
								<MdPublic size={17} className="mr-2 text-gray-600" />
								<p className="font-normal">{address.country}</p>
							</div>
						</div>
					</div>

					<div className="flex absolute top-4 right-2 mr-3 gap-4">
						<button onClick={() => handleOnEditButton(address)} className="cursor-pointer">
							<FaEdit size={18} className="text-teal-700" />
						</button>
						<button onClick={() => handleOnDeleteButton(address)} className="cursor-pointer">
							<FaTrash size={18} className="text-rose-600" />
						</button>
					</div>
				</div>
			))}
		</div>
	);
}

export default AddressList;
