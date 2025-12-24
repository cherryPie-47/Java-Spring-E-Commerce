import { Button, FormControl, FormHelperText, InputLabel, MenuItem, Select } from "@mui/material";
import { useState } from "react";
import Spinner from "../../shared/Spinner";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { updateDashboardOrderStatus } from "../../../store/actions";

function UpdateOrderForm({ isAdmin, setOpen, selectedId, selectedOrder, loader, setLoader }) {
	const blue500 = "#3b82f6";
	const blue600 = "#2563eb";

	const ORDER_STATUSES = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled", "Accepted"];
	const dispatch = useDispatch();

	const [orderStatus, setOrderStatus] = useState(selectedOrder?.status || "Accepted");
	const [error, setError] = useState("");
	const handleChangeOrderStatus = (event) => {
		setOrderStatus(event.target.value);
		setError("");
	};
	const handleUpdateOrderStatus = (event) => {
		event.preventDefault();
		if (!orderStatus) {
			setError("Order status is required");
			return;
		}
		dispatch(updateDashboardOrderStatus(selectedId, orderStatus, isAdmin, setOpen, setLoader, toast));
	};
	const close = () => {
		setOpen(false);
	};
	return (
		<div className="relative h-full py-5">
			<form className="space-y-4" onSubmit={handleUpdateOrderStatus}>
				<FormControl fullWidth variant="outlined" error={!!error}>
					<InputLabel id="order-status-label">Order Status</InputLabel>
					<Select
						labelId="order-status-label"
						label="Order Status"
						value={orderStatus}
						onChange={handleChangeOrderStatus}
					>
						{ORDER_STATUSES.map((status) => (
							<MenuItem key={status} value={status}>
								{status}
							</MenuItem>
						))}
					</Select>

					{error && <FormHelperText>{error}</FormHelperText>}
				</FormControl>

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
							"Update"
						)}
					</Button>
				</div>
			</form>
		</div>
	);
}

export default UpdateOrderForm;
