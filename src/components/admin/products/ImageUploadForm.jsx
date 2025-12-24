import { Button } from "@mui/material";
import { useRef, useState } from "react";
import { FaCloudUploadAlt } from "react-icons/fa";
import Spinner from "../../shared/Spinner";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { uploadDashboardProductImage } from "../../../store/actions";

function ImageUploadForm({ setOpen, selectedId, isAdmin, loader, setLoader }) {
	const blue500 = "#3b82f6";
	const blue600 = "#2563eb";
	const dispatch = useDispatch();
	const close = () => {
		setOpen(false);
	};

	const fileInputRef = useRef();
	const [imagePreview, setImagePreview] = useState(null);
	const [selectedFile, setSelectedFile] = useState(null);
	const handleImageChange = (event) => {
		const image = event?.target?.files[0];
		if (image && ["image/jpeg", "image/png", "image/jpg", "image/webp"].includes(image.type)) {
			const reader = new FileReader(); // Built-in browser API that reads the contents of files
			reader.readAsDataURL(image); // Convert the image into a Base64 string
			reader.onloadend = () => {
				// After conversion, set it to be the preview image
				setImagePreview(reader.result);
			};
			setSelectedFile(image); // We still need the original object to upload it to back-end server
		} else {
			toast.error("Please select a valid image file (.jpeg, .jpg, .png, .webp)");
			setImagePreview(null);
			setSelectedFile(null);
		}
	};
	const handleImageClear = () => {
		setImagePreview(null);
		setSelectedFile(null);
		fileInputRef.current.value = null;
	};
	const handleImageUpload = (event) => {
		event.preventDefault();
		if (!selectedFile) {
			toast.error("Please select an image before saving");
			return;
		}
		const formData = new FormData();
		formData.append("image", selectedFile);
		dispatch(uploadDashboardProductImage(selectedId, formData, isAdmin, setOpen, setLoader, toast));
	};

	return (
		<div className="relative h-full py-5">
			<form className="space-y-4" onSubmit={handleImageUpload}>
				<div className="flex flex-col w-full gap-4">
					<label
						htmlFor="fileUpload"
						className="flex w-full items-center justify-center text-blue-500 border border-dashed border-blue-500 rounded-md cursor-pointer p-3 gap-2"
					>
						<FaCloudUploadAlt size={24} />
						<span>Upload Product Image</span>
						<input
							id="fileUpload"
							type="file"
							ref={fileInputRef}
							onChange={handleImageChange}
							className="hidden"
							accept=".jpeg,.jpg,.png,.webp"
						/>
					</label>

					{imagePreview && (
						<div>
							<img src={imagePreview} alt="Image Preview" className="h-60 rounded-md mb-2" />
							<button
								onClick={handleImageClear}
								className="bg-rose-500 hover:bg-rose-600 text-white hover:text-slate-200 rounded-md cursor-pointer px-3 py-1.5"
							>
								Remove
							</button>
						</div>
					)}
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
							"Upload"
						)}
					</Button>
				</div>
			</form>
		</div>
	);
}

export default ImageUploadForm;
