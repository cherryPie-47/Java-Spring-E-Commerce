import { useSelector } from "react-redux";
import useDashboardCategoryFilter from "../../../hooks/useDashboardCategoryFilter";
import ErrorPage from "../../shared/ErrorPage";
import Loader from "../../shared/Loader";
import CategoryTable from "./CategoryTable";

function Categories() {
	const { dashboardCategories, dashboardPagination } = useSelector((state) => state.products);
	const { categoriesIsLoading, categoriesErrorMessage } = useSelector((state) => state.errors);
	useDashboardCategoryFilter();
	return (
		<div>
			{categoriesIsLoading ? (
				<div>
					<Loader />
				</div>
			) : categoriesErrorMessage ? (
				<div>
					<ErrorPage />
				</div>
			) : (
				<div>
					<CategoryTable categoriesInfo={dashboardCategories} pagination={dashboardPagination} />
				</div>
			)}
		</div>
	);
}

export default Categories;
