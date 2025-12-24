import { FaShoppingCart } from "react-icons/fa";
import OrderTable from "./OrderTable";
import { useSelector } from "react-redux";
import useDashboardOrderFilter from "../../../hooks/useDashboardOrderFilter";
import Loader from "../../shared/Loader";
import ErrorPage from "../../shared/ErrorPage";

function Orders() {
	const { dashboardOrders, pagination } = useSelector((state) => state.orders);
	const { generalIsLoading, generalErrorMessage } = useSelector((state) => state.errors);
	const isEmptyOrder = !dashboardOrders || dashboardOrders?.length === 0;
	const { user } = useSelector((state) => state.auth);
	const isAdmin = user && user.id && user.roles.includes("ROLE_ADMIN");
	useDashboardOrderFilter(isAdmin);

	return (
		<div className="pb-6 pt-20">
			{generalIsLoading ? (
				<div>
					<Loader />
				</div>
			) : generalErrorMessage ? (
				<div>
					<ErrorPage />
				</div>
			) : isEmptyOrder ? (
				<div className="flex flex-col items-center justify-center text-slate-700 py-10">
					<FaShoppingCart size={50} className="mb-3" />
					<h2 className="text-2xl font-semibold">No orders placed yet</h2>
				</div>
			) : (
				<div>
					<OrderTable isAdmin={isAdmin} ordersInfo={dashboardOrders} pagination={pagination} />
				</div>
			)}
		</div>
	);
}

export default Orders;
