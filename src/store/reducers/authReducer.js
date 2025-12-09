const initialState = {
	user: null,
	addresses: [],
	selectedAddress: {},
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
		default:
			return state;
	}
};

export default authReducer;
