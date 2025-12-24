import { HiH1 } from "react-icons/hi2";
import { MdAddShoppingCart } from "react-icons/md";
import Loader from "../../shared/Loader";
import ErrorPage from "../../shared/ErrorPage";
import ProductTable from "./ProductTable";
import { FaBoxOpen } from "react-icons/fa";
import { useSelector } from "react-redux";
import useDashboardProductFilter from "../../../hooks/useDashboardProductFilter";

function AdminProducts() {
	const { dashboardProducts, dashboardPagination } = useSelector((state) => state.products);
	const { productsIsLoading, productsErrorMessage } = useSelector((state) => state.errors);
	const { user } = useSelector((state) => state.auth);
	const isAdmin = user && user.id && user.roles.includes("ROLE_ADMIN");
	useDashboardProductFilter(isAdmin);

	return (
		<div>
			{productsIsLoading ? (
				<div>
					<Loader />
				</div>
			) : productsErrorMessage ? (
				<div>
					<ErrorPage message={productsErrorMessage} />
				</div>
			) : (
				<div>
					<ProductTable
						isAdmin={isAdmin}
						productsInfo={dashboardProducts}
						pagination={dashboardPagination}
					/>
				</div>
			)}
		</div>
	);
}

export default AdminProducts;
