import { Button } from "@mui/material";
import Spinner from "../../shared/Spinner";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import InputField from "../../shared/InputField";
import { addNewDashboardCategory, updateDashboardCategory } from "../../../store/actions";

function CategoryForm({
	setOpen,
	selectedId,
	selectedCategory,
	isUpdateForm = false,
	loader,
	setLoader,
}) {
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

	useEffect(() => {
		if (isUpdateForm && selectedCategory) {
			setValue("categoryName", selectedCategory?.categoryName);
		} else {
			setValue("categoryName", selectedCategory?.categoryName);
		}
	}, [isUpdateForm, selectedCategory]);

	const handleSaveCategory = async (data) => {
		if (!isUpdateForm) {
			const newCategory = { ...data };
			dispatch(addNewDashboardCategory(newCategory, reset, setOpen, setLoader, toast));
		} else {
			const updatedCategory = { ...data };
			dispatch(updateDashboardCategory(selectedId, updatedCategory, reset, setOpen, setLoader, toast));
		}
	};

	return (
		<div className="relative h-full py-5">
			<form className="space-y-8" onSubmit={handleSubmit(handleSaveCategory)}>
				<div className="flex flex-col md:flex-row w-full gap-4">
					<InputField
						id="categoryName"
						label="Category Name"
						type="text"
						message="*Category name is required"
						placeholder="Enter category name"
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
						) : isUpdateForm ? (
							"Update"
						) : (
							"Create"
						)}
					</Button>
				</div>
			</form>
		</div>
	);
}

export default CategoryForm;
