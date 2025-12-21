const initialState = {
	dashboardOrders: null,
	pagination: {},
};

const orderReducer = (state = initialState, action) => {
	switch (action.type) {
		case "FETCH_DASHBOARD_ORDERS":
			return {
				...state,
				dashboardOrders: action.payload,
				pagination: {
					...state.pagination,
					pageNumber: action.pageNumber,
					pageSize: action.pageSize,
					totalElements: action.totalElements,
					totalPages: action.totalPages,
					lastPage: action.lastPage,
				},
			};
		case "UPDATE_ORDER_STATUS":
			const newOrder = action.payload;
			const oldDashboardOrders = state.dashboardOrders;
			const newDashboardOrders = oldDashboardOrders.map((order) => {
				if (order.orderId === newOrder.orderId) {
					return newOrder;
				}
				return order;
			});
			return {
				...state,
				dashboardOrders: newDashboardOrders,
			};
		default:
			return state;
	}
};

export default orderReducer;
