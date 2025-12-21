import { DataGrid } from "@mui/x-data-grid";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { sellersColumns as columns } from "../../helper/tableColumns";
import Modal from "../../shared/Modal";
import SellerForm from "./SellerForm";
import { FaSellcast } from "react-icons/fa";
import { FaUserTag } from "react-icons/fa";

function SellerTable({ sellersInfo, pagination }) {
	const [currentPage, setCurrentPage] = useState(pagination?.pageNumber + 1 || 1);
	const [openSellerAddModal, setOpenSellerAddModal] = useState(false);
	const [loader, setLoader] = useState(false);
	const dispatch = useDispatch();

	const [searchParams] = useSearchParams();
	const nagivate = useNavigate();
	const pathname = useLocation().pathname;

	const isEmptySeller = !sellersInfo || sellersInfo.length === 0;
	const tableRecords = sellersInfo?.map((seller) => {
		return {
			id: seller.userId,
			username: seller.username,
		};
	});

	const handleAdd = () => {
		setOpenSellerAddModal(true);
	};

	const handlePaginationChange = (paginationModel) => {
		const page = paginationModel.page + 1;
		setCurrentPage(page);
		searchParams.set("page", page.toString());
		nagivate(`${pathname}?${searchParams}`);
	};

	return (
		<div>
			<div className="flex justify-end pt-6 pb-10">
				<button
					onClick={handleAdd}
					className="flex items-center bg-blue-500 hover:bg-blue-600 text-white hover:text-slate-200 rounded-md cursor-pointer duration-150 font-semibold py-2 px-4 gap-2"
				>
					<FaSellcast />
					Add Seller
				</button>
			</div>

			{isEmptySeller ? (
				<div className="flex flex-col justify-center items-center">
					<FaUserTag size={50} />
					<h1 className="text-slate-700 font-semibold text-center text-2xl pb-6">
						No seller created yet
					</h1>
				</div>
			) : (
				<div>
					<h1 className="text-slate-700 font-bold text-center text-3xl pb-6 uppercase">All Sellers</h1>

					<div>
						<DataGrid
							className="w-full"
							rows={tableRecords}
							columns={columns()}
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

						{/* Add Seller Modal */}
						<Modal
							isOpen={openSellerAddModal}
							setOpen={setOpenSellerAddModal}
							title={"Add New Seller Account"}
						>
							<SellerForm setOpen={setOpenSellerAddModal} loader={loader} setLoader={setLoader} />
						</Modal>
					</div>
				</div>
			)}
		</div>
	);
}

export default SellerTable;
