import { DataGrid } from "@mui/x-data-grid";
import { formatPrice } from "../../../utils/formatPrice";
import { ordersColumns as columns } from "../../helper/tableColumns";
import { useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import Modal from "../../shared/Modal";
import UpdateOrderForm from "./UpdateOrderForm";

function OrderTable({ isAdmin, ordersInfo, pagination }) {
	const [currentPage, setCurrentPage] = useState(pagination?.pageNumber + 1 || 1);
	const [openOrderUpdateModal, setOpenOrderUpdateModal] = useState(false);
	const [selectedOrder, setSelectedOrder] = useState(null);
	const [loader, setLoader] = useState(false);

	const [searchParams] = useSearchParams();
	const nagivate = useNavigate();
	const pathname = useLocation().pathname;

	const tableRecords = ordersInfo?.map((order) => {
		return {
			id: order.orderId,
			email: order.email,
			totalAmount: formatPrice(Number(order.totalAmount)),
			status: order.orderStatus,
			date: order.orderDate,
		};
	});

	const handlePaginationChange = (paginationModel) => {
		const page = paginationModel.page + 1;
		setCurrentPage(page);
		searchParams.set("page", page.toString());
		nagivate(`${pathname}?${searchParams}`);
	};

	const handleEdit = (order) => {
		setSelectedOrder(order);
		setOpenOrderUpdateModal(true);
	};

	return (
		<div>
			<h1 className="text-slate-700 text-3xl text-center font-bold uppercase pb-6">All Orders</h1>
			<DataGrid
				className="w-full"
				rows={tableRecords}
				columns={columns(handleEdit)}
				paginationMode="server"
				rowCount={pagination?.totalElements || 0}
				initialState={{
					pagination: {
						paginationModel: {
							pageSize: pagination?.pageSize || 10,
							page: currentPage - 1,
						},
					},
				}}
				onPaginationModelChange={handlePaginationChange}
				pageSizeOptions={[pagination?.pageSize || 10]}
				pagination
				paginationOption={{
					showFirstButton: true,
					showLastButton: true,
					hideNextButton: currentPage === pagination?.totalPages,
				}}
				disableRowSelectionOnClick
				disableColumnResize
			/>

			<Modal
				isOpen={openOrderUpdateModal}
				setOpen={setOpenOrderUpdateModal}
				title="Update Order Status"
			>
				<UpdateOrderForm
					setOpen={setOpenOrderUpdateModal}
					selectedId={selectedOrder?.id}
					selectedOrder={selectedOrder}
					isAdmin={isAdmin}
					loader={loader}
					setLoader={setLoader}
				/>
			</Modal>
		</div>
	);
}

export default OrderTable;
