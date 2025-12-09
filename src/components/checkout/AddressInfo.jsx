import { FaAddressBook } from "react-icons/fa";
import Skeleton from "../shared/Skeleton";
import { useState } from "react";
import AddressInfoModal from "./AddressInfoModal";
import AddressForm from "./AddressForm";
import AddressList from "./AddressList";
import { useDispatch, useSelector } from "react-redux";
import { deleteUserAddress, selectUserAddress } from "../../store/actions";
import DeleteConfirmModal from "./DeleteConfirmModal";
import toast from "react-hot-toast";

function AddressInfo({ addresses }) {
	const isAddressExist = addresses.length !== 0;
	const isLoading = false;
	const [openAddressModal, setOpenAddressModal] = useState(false);

	const dispatch = useDispatch();

	const [openDeleteConfirmModal, setOpenDeleteConfirmModal] = useState(false);
	const [loader, useLoader] = useState(false);
	// For React state
	// const [selectedAddress, setSelectedAddress] = useState(1);
	// const handleAddNewAddress = () => {
	// 	setSelectedAddress(0);
	// 	setOpenAddressModal(true);
	// };

	const { selectedAddress } = useSelector((state) => state.auth);
	const handleAddNewAddress = () => {
		dispatch(selectUserAddress());
		setOpenAddressModal(true);
	};
	const handleDeleteAddress = () => {
		dispatch(deleteUserAddress(selectedAddress?.addressId, toast));
		dispatch(selectUserAddress());
		setOpenDeleteConfirmModal(false);
	};
	return (
		<div className="pt-4">
			{isAddressExist ? (
				<>
					<div className="min-w-sm max-w-md mx-auto rounded-lg p-6">
						<h1 className="text-slate-700 text-center font-bold text-2xl">Select Address</h1>
						{isLoading ? (
							<div className="py-4 px-8">
								<Skeleton />
							</div>
						) : (
							<>
								<div className="space-y-4 pt-6">
									<AddressList
										addresses={addresses}
										selectedAddress={selectedAddress}
										// setSelectedAddress={setSelectedAddress}
										setOpenAddressModal={setOpenAddressModal}
										setOpenDeleteConfirmModal={setOpenDeleteConfirmModal}
									/>
								</div>

								<button
									onClick={handleAddNewAddress}
									className="bg-blue-500 hover:bg-blue-600 text-white hover:text-gray-200 cursor-pointer font-medium rounded-lg transition duration-150 px-4 py-2 mt-4 mb-10"
								>
									Add Address
								</button>
							</>
						)}
					</div>
				</>
			) : (
				<div className="max-w-md mx-auto rounded-lg p-6 flex flex-col justify-center items-center">
					<FaAddressBook size={50} className="text-gray-500 mb-4" />
					<h1 className="text-slate-700 text-center font-semibold text-2xl my-2">
						No Address Added Yet
					</h1>
					<h1 className="text-slate-500 text-center text-xl my-2">
						Please add your address to complete the purchase
					</h1>

					<button
						onClick={handleAddNewAddress}
						className="bg-blue-500 hover:bg-blue-600 text-white hover:text-gray-200 cursor-pointer font-medium rounded-lg transition duration-150 px-4 py-2 my-3"
					>
						Add Address
					</button>
				</div>
			)}
			<AddressInfoModal isOpen={openAddressModal} setOpen={setOpenAddressModal}>
				<AddressForm selectedAddress={selectedAddress} setOpenAddressModal={setOpenAddressModal} />
			</AddressInfoModal>

			<DeleteConfirmModal
				isOpen={openDeleteConfirmModal}
				setOpen={setOpenDeleteConfirmModal}
				title="Delete Address"
				handleDeleteAddress={handleDeleteAddress}
				loader={loader}
			/>
		</div>
	);
}

export default AddressInfo;
