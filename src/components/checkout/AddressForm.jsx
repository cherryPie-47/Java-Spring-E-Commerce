import { useForm } from "react-hook-form";
import InputField from "../shared/InputField";
import Spinner from "../shared/Spinner";
import { Link } from "react-router-dom";
import { FaAddressCard } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addOrUpdateAddress } from "../../store/actions";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";

function AddressForm({ selectedAddress, setOpenAddressModal }) {
	const {
		register,
		handleSubmit,
		setValue,
		formState: { errors },
	} = useForm({ mode: "onTouched" });
	// const { btnLoader } = useSelector((state) => state.errors); We don't need to store button state in Redux, useState is enough
	const dispatch = useDispatch();
	const [loader, setLoader] = useState(false);

	const handleAddNewAddress = async (data) => {
		dispatch(
			addOrUpdateAddress(data, selectedAddress?.addressId, setOpenAddressModal, setLoader, toast)
		);
	};
	useEffect(() => {
		if (selectedAddress?.addressId) {
			setValue("building", selectedAddress?.building);
			setValue("street", selectedAddress?.street);
			setValue("state", selectedAddress?.state);
			setValue("zipcode", selectedAddress?.zipcode);
			setValue("country", selectedAddress?.country);
		}
	}, [selectedAddress]);
	return (
		<div className="">
			<form onSubmit={handleSubmit(handleAddNewAddress)} className="">
				<div className="flex justify-center items-center font-semibold text-slate-700 py-2 px-4 mb-4">
					<FaAddressCard className="text-slate-700" size={24} />
					<h1 className="text-slate-700 text-center font-montserrat text-xl lg:text-2xl font-semibold mx-4">
						{selectedAddress?.addressId ? "Update Address" : "Add Address"}
					</h1>
				</div>

				<div className="flex flex-col gap-4">
					<InputField
						label="Building Name"
						required
						id="building"
						type="text"
						register={register}
						errors={errors}
						message="*Building name is required"
						placeholder="Enter building name"
						min={4}
					/>

					<InputField
						label="Street"
						required
						id="street"
						type="text"
						register={register}
						errors={errors}
						message="*Street name is required"
						placeholder="Enter street name"
						min={4}
					/>

					<InputField
						label="State"
						required
						id="state"
						type="text"
						register={register}
						errors={errors}
						message="*State name is required"
						placeholder="Enter state name"
						min={4}
					/>

					<InputField
						label="Zip Code"
						required
						id="zipcode"
						type="text"
						register={register}
						errors={errors}
						message="*Zip code is required"
						placeholder="Enter zip code"
						min={4}
					/>

					<InputField
						label="Country"
						required
						id="country"
						type="text"
						register={register}
						errors={errors}
						message="*Country name is required"
						placeholder="Enter country name"
						min={4}
					/>

					<button
						disabled={loader}
						type="submit"
						className="flex self-end text-white hover:text-gray-200 bg-blue-500 hover:bg-blue-600 hover:cursor-pointer rounded-md transition duration-150 px-4 py-2"
					>
						{loader ? (
							<>
								<Spinner />
								<p className="ml-2">Loading...</p>
							</>
						) : (
							"Save"
						)}
					</button>
				</div>
			</form>
		</div>
	);
}

export default AddressForm;
