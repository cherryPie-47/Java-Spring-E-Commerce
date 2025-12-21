const initialState = {
	analytics: {
		productCount: null,
		totalOrders: null,
		totalRevenue: null,
	},
};

const adminReducer = (state = initialState, action) => {
	switch (action.type) {
		case "FETCH_ANALYTICS":
			const { productCount, totalOrders, totalRevenue } = action.payload;
			return {
				...state,
				analytics: {
					productCount,
					totalOrders,
					totalRevenue,
				},
			};
		default:
			return state;
	}
};

export default adminReducer;
