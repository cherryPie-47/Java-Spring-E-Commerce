const initialState = {
	products: null,
	dashboardProducts: null,
	categories: null,
	dashboardCategories: null,
	pagination: {},
	dashboardPagination: {},
};

const productReducer = (state = initialState, action) => {
	switch (action.type) {
		case "FETCH_PRODUCTS":
			return {
				...state,
				products: action.payload,
				pagination: {
					...state.pagination,
					pageNumber: action.pageNumber,
					pageSize: action.pageSize,
					totalElements: action.totalElements,
					totalPages: action.totalPages,
					lastPage: action.lastPage,
				},
			};
		case "FETCH_DASHBOARD_PRODUCTS":
			return {
				...state,
				dashboardProducts: action.payload,
				dashboardPagination: {
					...state.pagination,
					pageNumber: action.pageNumber,
					pageSize: action.pageSize,
					totalElements: action.totalElements,
					totalPages: action.totalPages,
					lastPage: action.lastPage,
				},
			};
		case "UPDATE_DASHBOARD_PRODUCT":
			const updatedProduct = action.payload;
			const newDashboardProducts = state.dashboardProducts?.map((product) => {
				if (product.productId === updatedProduct.productId) {
					return updatedProduct;
				}
				return product;
			});
			return {
				...state,
				dashboardProducts: newDashboardProducts,
			};
		case "UPLOAD_DASHBOARD_PRODUCT_IMAGE":
			const imgUpdatedProduct = action.payload;
			const imgUpdatedDashboardProducts = state.dashboardProducts?.map((product) => {
				if (product.productId === imgUpdatedProduct.productId) {
					return imgUpdatedProduct;
				}
				return product;
			});
			return {
				...state,
				dashboardProducts: imgUpdatedDashboardProducts,
			};
		case "ADD_DASHBOARD_PRODUCT":
			const newProduct = action.payload;
			if (state.dashboardProducts === null) {
				return {
					...state,
					dashboardProducts: [newProduct],
				};
			} else {
				const newDashboardProducts = [...state.dashboardProducts, newProduct];
				return {
					...state,
					dashboardProducts: newDashboardProducts,
				};
			}
		case "DELETE_DASHBOARD_PRODUCT":
			const deletedProduct = action.payload;
			return {
				...state,
				dashboardProducts: state.dashboardProducts.filter(
					(product) => product.productId !== deletedProduct.productId
				),
			};
		case "FETCH_CATEGORIES":
			return {
				...state,
				categories: action.payload,
			};
		case "FETCH_DASHBOARD_CATEGORIES":
			return {
				...state,
				dashboardCategories: action.payload,
				dashboardPagination: {
					...state.dashboardPagination,
					pageNumber: action.pageNumber,
					pageSize: action.pageSize,
					totalElements: action.totalElements,
					totalPages: action.totalPages,
					lastPage: action.lastPage,
				},
			};
		case "ADD_DASHBOARD_CATEGORY":
			const newCategory = action.payload;
			if (state.dashboardCategories === null) {
				return {
					...state,
					dashboardCategories: [newCategory],
				};
			} else {
				const newDashboardCategories = [...state.dashboardCategories, newCategory];
				return {
					...state,
					dashboardCategories: newDashboardCategories,
				};
			}
		case "UPDATE_DASHBOARD_CATEGORY":
			const updatedCategory = action.payload;
			const newDashboardCategories = state.dashboardCategories?.map((category) => {
				if (category.categoryId === updatedCategory.categoryId) {
					return updatedCategory;
				}
				return category;
			});
			return {
				...state,
				dashboardCategories: newDashboardCategories,
			};
		case "DELETE_DASHBOARD_CATEGORY":
			const deletedCategory = action.payload;
			return {
				...state,
				dashboardCategories: state.dashboardCategories.filter(
					(category) => category.categoryId !== deletedCategory.categoryId
				),
			};
		default:
			return state;
	}
};

export default productReducer;
