import { FaEdit, FaEye, FaImage, FaTrashAlt } from "react-icons/fa";

const ordersColumns = (handleEdit) => [
	{
		field: "id",
		headerName: "Order ID",
		minWidth: 180,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: true,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold",
		cellClassName: "text-slate-700 font-normal",
		renderHeader: (gridParams) => <span className="text-center">Order ID</span>,
	},
	{
		// Column for customer email
		field: "email",
		headerName: "Email",
		width: 250,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: false,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold text-center",
		cellClassName: "text-slate-700 font-normal text-center",
		renderHeader: (gridParams) => <span className="text-center">Email</span>,
	},
	{
		// Column for the total amount of the order
		field: "totalAmount",
		headerName: "Total Amount",
		width: 200,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: false,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold text-center",
		cellClassName: "text-slate-700 font-normal text-center",
		renderHeader: (gridParams) => <span className="text-center">Total Amount</span>,
	},
	{
		// Column to display order status (e.g., Pending, Shipped)
		field: "status",
		headerName: "Status",
		width: 200,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: false,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold text-center",
		cellClassName: "text-slate-700 font-normal text-center",
		renderHeader: (gridParams) => <span className="text-center">Status</span>,
	},
	{
		// Column for order creation date
		field: "date",
		headerName: "Order Date",
		width: 200,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: false,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold text-center",
		cellClassName: "text-slate-700 font-normal text-center",
		renderHeader: (gridParams) => <span className="text-center">Order Date</span>,
	},
	{
		// Custom action column with an "Edit" button
		field: "action",
		headerName: "Action",
		width: 250,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: false,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold text-center",
		cellClassName: "text-slate-700 font-normal text-center",
		renderHeader: (gridParams) => <span className="text-center">Action</span>,
		renderCell: (gridParams) => (
			<div className="flex justify-center items-center h-full space-x-2">
				<button
					onClick={() => {
						handleEdit(gridParams.row);
					}}
					className="flex items-center h-9 text-white hover:text-gray-200 bg-blue-500 hover:bg-blue-600 cursor-pointer rounded-md px-4 my-auto"
				>
					<FaEdit className="mr-2 mb-0.5" />
					Edit
				</button>
			</div>
		),
	},
];

const productsColumns = (handleProductView, handleEdit, handleImageUpload, handleDelete) => [
	{
		field: "id",
		headerName: "productId",
		width: 125,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: true,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold",
		cellClassName: "text-slate-700 font-normal",
		renderHeader: (gridParams) => <span className="text-center">Product ID</span>,
	},
	{
		// Column for product name
		field: "productName",
		headerName: "Product Name",
		width: 180,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: false,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold",
		cellClassName: "text-slate-700 font-normal",
		renderHeader: (gridParams) => <span className="text-center">Product Name</span>,
	},
	{
		// Column for product description
		field: "description",
		headerName: "Description",
		width: 250,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: false,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold",
		cellClassName: "text-slate-700 font-normal",
		renderHeader: (gridParams) => <span className="text-center">Description</span>,
	},
	{
		// Column for product quantity
		field: "quantity",
		headerName: "Quantity",
		width: 125,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: false,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold",
		cellClassName: "text-slate-700 font-normal",
		renderHeader: (gridParams) => <span className="text-center">Quantity</span>,
	},
	{
		// Column for product price
		field: "price",
		headerName: "Price",
		width: 125,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: false,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold",
		cellClassName: "text-slate-700 font-normal",
		renderHeader: (gridParams) => <span className="text-center">Price</span>,
	},
	{
		// Column for product discount
		field: "discount",
		headerName: "Discount",
		width: 125,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: false,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold",
		cellClassName: "text-slate-700 font-normal",
		renderHeader: (gridParams) => <span className="text-center">Discount</span>,
	},
	{
		// Column for product special price
		field: "specialPrice",
		headerName: "Special Price",
		width: 125,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: false,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold",
		cellClassName: "text-slate-700 font-normal",
		renderHeader: (gridParams) => <span className="text-center">Special Price</span>,
	},
	{
		// Custom action column
		field: "action",
		headerName: "Action",
		minWidth: 100,
		width: 500,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: false,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold text-center",
		cellClassName: "text-slate-700 font-normal text-center",
		renderHeader: (gridParams) => <span className="text-center">Action</span>,
		renderCell: (gridParams) => (
			<div className="flex justify-center items-center h-full space-x-2">
				<button
					onClick={() => {
						handleProductView(gridParams.row);
					}}
					className="flex items-center h-9 text-white hover:text-gray-200 bg-slate-500 hover:bg-slate-600 cursor-pointer rounded-md px-4 my-auto"
				>
					<FaEye className="mr-2 mb-0.5" />
					View
				</button>

				<button
					onClick={() => {
						handleEdit(gridParams.row);
					}}
					className="flex items-center h-9 text-white hover:text-gray-200 bg-blue-500 hover:bg-blue-600 cursor-pointer rounded-md px-4 my-auto"
				>
					<FaEdit className="mr-2 mb-0.5" />
					Edit
				</button>

				<button
					onClick={() => {
						handleImageUpload(gridParams.row);
					}}
					className="flex items-center h-9 text-white hover:text-gray-200 bg-green-500 hover:bg-green-600 cursor-pointer rounded-md px-4 my-auto"
				>
					<FaImage className="mr-2 mb-0.5" />
					Image Upload
				</button>

				<button
					onClick={() => {
						handleDelete(gridParams.row);
					}}
					className="flex items-center h-9 text-white hover:text-gray-200 bg-rose-500 hover:bg-rose-600 cursor-pointer rounded-md px-4 my-auto"
				>
					<FaTrashAlt className="mr-2 mb-0.5" />
					Delete
				</button>
			</div>
		),
	},
];

const categoriesColumns = (handleEdit, handleDelete) => [
	{
		field: "id",
		headerName: "categoryId",
		width: 125,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: true,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold",
		cellClassName: "text-slate-700 font-normal",
		renderHeader: (gridParams) => <span className="text-center">Category ID</span>,
	},
	{
		// Column for category name
		field: "categoryName",
		headerName: "Category Name",
		width: 180,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: false,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold",
		cellClassName: "text-slate-700 font-normal",
		renderHeader: (gridParams) => <span className="text-center">Category Name</span>,
	},
	{
		// Custom action column
		field: "action",
		headerName: "Action",
		minWidth: 100,
		width: 300,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: false,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold text-center",
		cellClassName: "text-slate-700 font-normal text-center",
		renderHeader: (gridParams) => <span className="text-center">Action</span>,
		renderCell: (gridParams) => (
			<div className="flex justify-center items-center h-full space-x-2">
				<button
					onClick={() => {
						handleEdit(gridParams.row);
					}}
					className="flex items-center h-9 text-white hover:text-gray-200 bg-blue-500 hover:bg-blue-600 cursor-pointer rounded-md px-4 my-auto"
				>
					<FaEdit className="mr-2 mb-0.5" />
					Edit
				</button>

				<button
					onClick={() => {
						handleDelete(gridParams.row);
					}}
					className="flex items-center h-9 text-white hover:text-gray-200 bg-rose-500 hover:bg-rose-600 cursor-pointer rounded-md px-4 my-auto"
				>
					<FaTrashAlt className="mr-2 mb-0.5" />
					Delete
				</button>
			</div>
		),
	},
];

const sellersColumns = () => [
	{
		field: "id",
		headerName: "sellerId",
		width: 125,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: true,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold",
		cellClassName: "text-slate-700 font-normal",
		renderHeader: (gridParams) => <span className="text-center">User ID</span>,
	},
	{
		// Column for category name
		field: "username",
		headerName: "Username",
		width: 180,
		align: "center",
		headerAlign: "center",
		editable: false,
		sortable: false,
		disableColumnMenu: true,
		headerClassName: "text-black font-semibold",
		cellClassName: "text-slate-700 font-normal",
		renderHeader: (gridParams) => <span className="text-center">Username</span>,
	},
];

export { ordersColumns, productsColumns, categoriesColumns, sellersColumns };
