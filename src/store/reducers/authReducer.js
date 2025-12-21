const initialState = {
	user: null,
	dashboardSellers: null,
	dashboardPagination: {},
	addresses: [],
	selectedAddress: {},
	clientSecret: null,
};

const authReducer = (state = initialState, action) => {
	switch (action.type) {
		case "LOGIN_USER":
			return {
				...state,
				user: action.payload,
			};
		case "LOGOUT_USER":
			return initialState;
		case "FETCH_ADDRESSES":
			return {
				...state,
				addresses: action.payload,
			};
		case "SELECT_ADDRESS":
			return {
				...state,
				selectedAddress: action.payload,
			};
		case "DELETE_ADDRESS":
			const addressToRemove = action.payload;
			const newAddresses = state.addresses.filter(
				(address) => address.addressId !== addressToRemove.addressId
			);
			return {
				...state,
				addresses: newAddresses,
			};
		case "REMOVE_CLIENT_SECRET_AND_ADDRESS":
			return {
				...state,
				selectedAddress: {},
				clientSecret: null,
			};
		case "FETCH_CLIENT_SECRET":
			return {
				...state,
				clientSecret: action.payload,
			};
		case "FETCH_DASHBOARD_SELLERS":
			const dashboardSellers = action.payload;
			return {
				...state,
				dashboardSellers,
				dashboardPagination: {
					...state.dashboardPagination,
					pageNumber: action.pageNumber,
					pageSize: action.pageSize,
					totalElements: action.totalElements,
					totalPages: action.totalPages,
					lastPage: action.lastPage,
				},
			};
		case "REGISTER_DASHBOARD_SELLER":
			return state;
		default:
			return state;
	}
};

export default authReducer;
