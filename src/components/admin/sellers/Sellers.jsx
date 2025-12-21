import { useSelector } from "react-redux";
import useDashboardSellerFilter from "../../../hooks/useDashboardSellerFilter";
import ErrorPage from "../../shared/ErrorPage";
import Loader from "../../shared/Loader";
import SellerTable from "./SellerTable";

function Seller() {
	const { dashboardSellers, dashboardPagination } = useSelector((state) => state.auth);
	const { generalIsLoading, generalErrorMessage } = useSelector((state) => state.errors);
	useDashboardSellerFilter();
	return (
		<div>
			{generalIsLoading ? (
				<div>
					<Loader />
				</div>
			) : generalErrorMessage ? (
				<div>
					<ErrorPage />
				</div>
			) : (
				<div>
					<SellerTable sellersInfo={dashboardSellers} pagination={dashboardPagination} />
				</div>
			)}
		</div>
	);
}

export default Seller;
