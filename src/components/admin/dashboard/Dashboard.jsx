import { FaBoxOpen, FaShoppingCart } from "react-icons/fa";
import DashboardOverview from "./DashboardOverview";
import { FaDollarSign } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchDashboardAnalytics } from "../../../store/actions";
import Loader from "../../shared/Loader";
import ErrorPage from "../../shared/ErrorPage";

function Dashboard() {
	const dispatch = useDispatch();
	const {
		analytics: { productCount, totalOrders, totalRevenue },
	} = useSelector((state) => state.admin);
	const { generalIsLoading, generalErrorMessage } = useSelector((state) => state.errors);

	useEffect(() => {
		dispatch(fetchDashboardAnalytics());
	}, [dispatch]);

	if (generalIsLoading) {
		return <Loader />;
	}

	if (generalErrorMessage) {
		return <ErrorPage message={generalErrorMessage} />;
	}
	return (
		<div className="flex flex-col md:flex-row lg:justify-between border border-slate-400 rounded-lg bg-linear-to-r from-blue-50 to-blue-100 shadow-lg mt-8">
			<DashboardOverview title="Total Products" amount={productCount} Icon={FaBoxOpen} />
			<DashboardOverview title="Total Orders" amount={totalOrders} Icon={FaShoppingCart} />
			<DashboardOverview title="Total Revenue" amount={totalRevenue} isCurrency Icon={FaDollarSign} />
		</div>
	);
}

export default Dashboard;
