import { DataGrid } from "@mui/x-data-grid";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaBoxOpen } from "react-icons/fa";
import { MdAddShoppingCart } from "react-icons/md";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { categoriesColumns as columns } from "../../helper/tableColumns";
import Modal from "../../shared/Modal";
import CategoryForm from "./CategoryForm";
import DeleteModal from "../../shared/DeleteModal";
import { deleteDashboardCategory } from "../../../store/actions";

function CategoryTable({ categoriesInfo, pagination }) {
	const [currentPage, setCurrentPage] = useState(pagination?.pageNumber + 1 || 1);
	const [openCategoryUpdateModal, setOpenCategoryUpdateModal] = useState(false);
	const [openCategoryAddModal, setOpenCategoryAddModal] = useState(false);
	const [openCategoryDeleteModal, setOpenCategoryDeleteModal] = useState(false);
	const [selectedCategory, setSelectedCategory] = useState(null);
	const [loader, setLoader] = useState(false); // We use one btnLoader for all button component
	const dispatch = useDispatch();

	const [searchParams] = useSearchParams();
	const nagivate = useNavigate();
	const pathname = useLocation().pathname;

	const isEmptyCategory = !categoriesInfo || categoriesInfo.length === 0;
	const tableRecords = categoriesInfo?.map((category) => {
		return {
			id: category.categoryId,
			categoryName: category.categoryName,
		};
	});

	const handleAdd = () => {
		// Guarantee to have only one active modal
		setOpenCategoryUpdateModal(false);

		setOpenCategoryAddModal(true);
		setSelectedCategory(null);
	};
	const handleEdit = (category) => {
		// Guarantee to have only one active modal
		setOpenCategoryAddModal(false);

		setOpenCategoryUpdateModal(true);
		setSelectedCategory(category);
	};
	const handleDelete = (category) => {
		setOpenCategoryDeleteModal(true);
		setSelectedCategory(category);
	};
	const handleConfirmedDelete = () => {
		if (selectedCategory) {
			dispatch(
				deleteDashboardCategory(selectedCategory?.id, setOpenCategoryDeleteModal, setLoader, toast)
			);
		}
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
					<MdAddShoppingCart />
					Add Category
				</button>
			</div>

			{isEmptyCategory ? (
				<div className="flex flex-col justify-center items-center">
					<FaBoxOpen size={50} />
					<h1 className="text-slate-700 font-semibold text-center text-2xl pb-6">
						No category created yet
					</h1>

					<Modal
						isOpen={openCategoryAddModal}
						setOpen={setOpenCategoryAddModal}
						title={"Add New Category"}
					>
						<CategoryForm
							setOpen={setOpenCategoryAddModal}
							isUpdateForm={false}
							loader={loader}
							setLoader={setLoader}
						/>
					</Modal>
				</div>
			) : (
				<div>
					<h1 className="text-slate-700 font-bold text-center text-3xl pb-6 uppercase">
						All Categories
					</h1>

					<div>
						<DataGrid
							className="w-full"
							rows={tableRecords}
							columns={columns(handleEdit, handleDelete)}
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

						{/* Add - Update Category Modal */}
						<Modal
							isOpen={openCategoryUpdateModal ? openCategoryUpdateModal : openCategoryAddModal}
							setOpen={openCategoryUpdateModal ? setOpenCategoryUpdateModal : setOpenCategoryAddModal}
							title={openCategoryUpdateModal ? "Update Category" : "Add New Category"}
						>
							<CategoryForm
								setOpen={openCategoryUpdateModal ? setOpenCategoryUpdateModal : setOpenCategoryAddModal}
								selectedId={selectedCategory?.id}
								selectedCategory={selectedCategory}
								isUpdateForm={openCategoryUpdateModal ? true : false}
								loader={loader}
								setLoader={setLoader}
							/>
						</Modal>

						{/* Delete Confirmation Modal */}
						<DeleteModal
							isOpen={openCategoryDeleteModal}
							setOpen={setOpenCategoryDeleteModal}
							handleDelete={handleConfirmedDelete}
							title="Delete Category"
						></DeleteModal>
					</div>
				</div>
			)}
		</div>
	);
}

export default CategoryTable;
