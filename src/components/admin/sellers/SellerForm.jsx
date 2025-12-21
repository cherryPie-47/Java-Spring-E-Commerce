import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import InputField from "../../shared/InputField";
import { Button } from "@mui/material";
import Spinner from "../../shared/Spinner";
import { addNewDashboardSeller } from "../../../store/actions";
import toast from "react-hot-toast";

function SellerForm({ setOpen, loader, setLoader }) {
	const blue500 = "#3b82f6";
	const blue600 = "#2563eb";
	const dispatch = useDispatch();
	const close = () => {
		setOpen(false);
	};

	const {
		register,
		handleSubmit,
		reset,
		setValue,
		formState: { errors },
	} = useForm({
		mode: "onTouched",
	});

	const handleSaveSeller = async (data) => {
		const newSeller = { ...data };
		dispatch(addNewDashboardSeller(newSeller, reset, setOpen, setLoader, toast));
	};
	return (
		<div className="relative h-full py-5">
			<form className="space-y-8" onSubmit={handleSubmit(handleSaveSeller)}>
				<div className="flex flex-col md:flex-row w-full gap-4">
					<InputField
						id="username"
						label="Username"
						type="text"
						message="*Username is required"
						placeholder="Enter username"
						required
						min={4}
						register={register}
						errors={errors}
					/>
				</div>

				<div className="flex flex-col md:flex-row w-full gap-4">
					<InputField
						id="email"
						label="Email"
						type="email"
						message="*Email is required"
						placeholder="Enter email"
						required
						min={4}
						register={register}
						errors={errors}
					/>
				</div>

				<div className="flex flex-col md:flex-row w-full gap-4">
					<InputField
						id="password"
						label="Password"
						type="password"
						message="*password is required"
						placeholder="Enter password"
						required
						min={4}
						register={register}
						errors={errors}
					/>
				</div>

				<div className="flex w-full justify-between absolute bottom-14">
					<Button disabled={loader} onClick={close} variant="outlined">
						Cancel
					</Button>

					<Button
						disabled={loader}
						variant="contained"
						color="primary"
						type="submit"
						sx={{
							backgroundColor: blue500,
							"&:hover": {
								backgroundColor: blue600,
							},
						}}
					>
						{loader ? (
							<div className="flex items-center gap-2">
								<Spinner /> Loading...
							</div>
						) : (
							"Create"
						)}
					</Button>
				</div>
			</form>
		</div>
	);
}

export default SellerForm;
