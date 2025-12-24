import { DataGrid } from "@mui/x-data-grid";
import { useState } from "react";
import { productsColumns as columns } from "../../helper/tableColumns";
import Modal from "../../shared/Modal";
import ProductForm from "./ProductForm";
import { MdAddShoppingCart } from "react-icons/md";
import { FaBoxOpen } from "react-icons/fa";
import DeleteModal from "../../shared/DeleteModal";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { deleteDashboardProduct } from "../../../store/actions";
import ImageUploadForm from "./ImageUploadForm";
import ProductViewModal from "../../shared/ProductViewModal";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

function ProductTable({ isAdmin, productsInfo, pagination }) {
	const [currentPage, setCurrentPage] = useState(pagination?.pageNumber + 1 || 1);
	const [openProductUpdateModal, setOpenProductUpdateModal] = useState(false);
	const [openProductAddModal, setOpenProductAddModal] = useState(false);
	const [openProductViewModal, setOpenProductViewModal] = useState(false);
	const [openProductDeleteModal, setOpenProductDeleteModal] = useState(false);
	const [openProductImageModal, setOpenProductImageModal] = useState(false);
	const [selectedProduct, setSelectedProduct] = useState(null);
	const [loader, setLoader] = useState(false); // We use one btnLoader for all button component
	const dispatch = useDispatch();

	const [searchParams] = useSearchParams();
	const nagivate = useNavigate();
	const pathname = useLocation().pathname;

	const isEmptyProduct = !productsInfo || productsInfo.length === 0;
	const tableRecords = productsInfo?.map((product) => {
		return {
			// We use all fields of products (spreading is optional - for future development)
			id: product.productId,
			productName: product.productName,
			description: product.description,
			image: product.image,
			quantity: product.quantity,
			price: product.price,
			discount: product.discount,
			specialPrice: product.specialPrice,
		};
	});

	const handleAdd = () => {
		// Guarantee to have only one active modal
		setOpenProductUpdateModal(false);
		setOpenProductViewModal(false);
		setOpenProductImageModal(false);

		setOpenProductAddModal(true);
		setSelectedProduct(null);
	};

	const handleProductView = (product) => {
		// Guarantee to have only one active modal
		setOpenProductAddModal(false);
		setOpenProductUpdateModal(false);
		setOpenProductImageModal(false);

		setOpenProductViewModal(true);
		const formattedProduct = { ...product, productId: product.id };
		setSelectedProduct(formattedProduct);
	};
	const handleEdit = (product) => {
		// Guarantee to have only one active modal
		setOpenProductAddModal(false);
		setOpenProductViewModal(false);
		setOpenProductImageModal(false);

		setOpenProductUpdateModal(true);
		setSelectedProduct(product);
	};
	const handleDelete = (product) => {
		setOpenProductDeleteModal(true);
		setSelectedProduct(product);
	};
	const handleConfirmedDelete = () => {
		if (selectedProduct) {
			dispatch(
				deleteDashboardProduct(
					selectedProduct?.id,
					isAdmin,
					setOpenProductDeleteModal,
					setLoader,
					toast
				)
			);
		}
	};
	const handleImageUpload = (product) => {
		// Guarantee to have only one active modal
		setOpenProductAddModal(false);
		setOpenProductUpdateModal(false);
		setOpenProductViewModal(false);

		setSelectedProduct(product);
		setOpenProductImageModal(true);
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
					Add Product
				</button>
			</div>

			{isEmptyProduct ? (
				<div className="flex flex-col justify-center items-center">
					<FaBoxOpen size={50} />
					<h1 className="text-slate-700 font-semibold text-center text-2xl pb-6">
						No product created yet
					</h1>

					<Modal isOpen={openProductAddModal} setOpen={setOpenProductAddModal} title={"Add New Product"}>
						<ProductForm
							setOpen={setOpenProductAddModal}
							isUpdateForm={false}
							loader={loader}
							setLoader={setLoader}
						/>
					</Modal>
				</div>
			) : (
				<div>
					<h1 className="text-slate-700 font-bold text-center text-3xl pb-6 uppercase">All Products</h1>

					<div>
						<DataGrid
							className="w-full"
							rows={tableRecords}
							columns={columns(handleProductView, handleEdit, handleImageUpload, handleDelete)}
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

						{/* Add - Update Product Modal */}
						<Modal
							isOpen={openProductUpdateModal ? openProductUpdateModal : openProductAddModal}
							setOpen={openProductUpdateModal ? setOpenProductUpdateModal : setOpenProductAddModal}
							title={openProductUpdateModal ? "Update Product" : "Add New Product"}
						>
							<ProductForm
								setOpen={openProductUpdateModal ? setOpenProductUpdateModal : setOpenProductAddModal}
								selectedId={selectedProduct?.id}
								selectedProduct={selectedProduct}
								isUpdateForm={openProductUpdateModal ? true : false}
								isAdmin={isAdmin}
								loader={loader}
								setLoader={setLoader}
							/>
						</Modal>

						{/* Delete Confirmation Modal */}
						<DeleteModal
							isOpen={openProductDeleteModal}
							setOpen={setOpenProductDeleteModal}
							handleDelete={handleConfirmedDelete}
							title="Delete Product"
						></DeleteModal>

						{/* Image Upload Modal */}
						<Modal
							isOpen={openProductImageModal}
							setOpen={setOpenProductImageModal}
							title="Upload Product Image"
						>
							<ImageUploadForm
								setOpen={setOpenProductImageModal}
								selectedId={selectedProduct?.id}
								isAdmin={isAdmin}
								loader={loader}
								setLoader={setLoader}
							/>
						</Modal>

						{/* View Modal */}
						<ProductViewModal
							isOpen={openProductViewModal}
							setOpen={setOpenProductViewModal}
							product={selectedProduct}
							isAvailable={selectedProduct?.quantity > 0}
						/>
					</div>
				</div>
			)}
		</div>
	);
}

export default ProductTable;
