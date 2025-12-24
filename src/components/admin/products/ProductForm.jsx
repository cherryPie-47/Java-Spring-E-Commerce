import { useForm } from "react-hook-form";
import InputField from "../../shared/InputField";
import { Button } from "@mui/material";
import Spinner from "../../shared/Spinner";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
	addNewDashboardProduct,
	fetchCategories,
	updateDashboardProduct,
} from "../../../store/actions";
import SelectTextField from "../../shared/SelectTextField";
import Skeleton from "../../shared/Skeleton";
function ProductForm({
	setOpen,
	selectedId,
	selectedProduct,
	isUpdateForm = false,
	isAdmin,
	loader,
	setLoader,
}) {
	const blue500 = "#3b82f6";
	const blue600 = "#2563eb";
	const dispatch = useDispatch();
	const close = () => {
		setOpen(false);
	};
	const [selectedCategory, setSelectedCategory] = useState(null);
	const { categories } = useSelector((state) => state.products);
	const { categoriesIsLoading } = useSelector((state) => state.errors);
	const categoriesList = categories?.map((category) => {
		// Create a new categories list to match SelectedTextField
		return {
			id: category.categoryId,
			name: category.categoryName,
		};
	});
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
		if (isUpdateForm && selectedProduct) {
			setValue("productName", selectedProduct?.productName);
			setValue("description", selectedProduct?.description);
			setValue("quantity", selectedProduct?.quantity);
			setValue("price", selectedProduct?.price);
			setValue("discount", selectedProduct?.discount);
		}
	}, [isUpdateForm, selectedProduct]);

	useEffect(() => {
		if (!isUpdateForm && !selectedProduct) {
			// We can implement query string later
			// For now, fetchCategories will only be triggered once whenever we open AddModal
			dispatch(fetchCategories());
		}
	}, []);

	useEffect(() => {
		if (!categoriesIsLoading && categoriesList) {
			setSelectedCategory(categoriesList[0]);
		}
	}, [categories]);

	// We use the same handler for both add new and update product
	const handleSaveProduct = async (data) => {
		if (!isUpdateForm) {
			const newProduct = { ...data };
			dispatch(
				addNewDashboardProduct(
					selectedCategory?.id,
					newProduct,
					isAdmin,
					reset,
					setOpen,
					setLoader,
					toast
				)
			);
		} else {
			const updatedProduct = { ...data, productId: selectedId };
			dispatch(
				updateDashboardProduct(selectedId, updatedProduct, isAdmin, reset, setOpen, setLoader, toast)
			);
		}
	};

	if (categoriesIsLoading && !isUpdateForm) {
		return <Skeleton />;
	}

	return (
		<div className="relative h-full py-5">
			<form className="space-y-8" onSubmit={handleSubmit(handleSaveProduct)}>
				<div className="flex flex-col md:flex-row w-full gap-4">
					<InputField
						id="productName"
						label="Product Name"
						type="text"
						message="*Product name is required"
						placeholder="Enter product name"
						required
						min={4}
						register={register}
						errors={errors}
					/>
					{!isUpdateForm && (
						<SelectTextField
							id="categories"
							label="Select Category"
							select={selectedCategory}
							setSelect={setSelectedCategory}
							lists={categoriesList}
						/>
					)}
				</div>

				<div className="flex flex-col md:flex-row w-full gap-4">
					<InputField
						id="description"
						label="Description"
						type="text"
						message="*Description is required"
						placeholder="Enter description"
						required
						textarea
						rows={5}
						register={register}
						errors={errors}
					/>
				</div>

				<div className="flex flex-col md:flex-row w-full gap-4">
					<InputField
						id="quantity"
						label="Quantity"
						type="number"
						message="*Quantity is required"
						placeholder="Enter quantity"
						required
						min={0}
						register={register}
						errors={errors}
					/>
					<InputField
						id="price"
						label="Price"
						type="number"
						message="*Price is required"
						placeholder="Enter price"
						required
						min={0}
						register={register}
						errors={errors}
					/>
					<InputField
						id="discount"
						label="Discount"
						type="number"
						message="*Discount is required"
						placeholder="Enter discount"
						required
						min={0}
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

export default ProductForm;
