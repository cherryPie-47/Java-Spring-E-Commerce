const initialState = {
	productsIsLoading: false,
	productsErrorMessage: null,
	categoriesIsLoading: false,
	categoriesErrorMessage: null,
	cartIsLoading: false,
	cartErrorMessage: null,
	paymentIsLoading: false,
	paymentErrorMessage: null,
	generalIsLoading: false,
	generalErrorMessage: null,
	// btnLoader: false,
};

const errorReducer = (state = initialState, action) => {
	switch (action.type) {
		case "PRODUCTS_IS_FETCHING":
			return {
				...state,
				productsIsLoading: true,
				productsErrorMessage: null,
			};
		case "PRODUCTS_IS_SUCCESS":
			return {
				...state,
				productsIsLoading: false,
				productsErrorMessage: null,
			};
		case "PRODUCTS_IS_ERROR":
			return {
				...state,
				productsIsLoading: false,
				productsErrorMessage: action.payload,
			};
		case "CATEGORIES_IS_FETCHING":
			return {
				...state,
				categoriesIsLoading: true,
				categoriesErrorMessage: null,
			};
		case "CATEGORIES_IS_SUCCESS":
			return {
				...state,
				categoriesIsLoading: false,
				categoriesErrorMessage: null,
			};
		case "CATEGORIES_IS_ERROR":
			return {
				...state,
				categoriesIsLoading: false,
				categoriesErrorMessage: action.payload,
			};
		case "USER_CART_IS_FETCHING":
			return {
				...state,
				cartIsLoading: true,
				cartErrorMessage: null,
			};
		case "USER_CART_IS_LOADING":
			return {
				...state,
				cartIsLoading: true,
				cartErrorMessage: null,
			};
		case "USER_CART_IS_SUCCESS":
			return {
				...state,
				cartIsLoading: false,
				cartErrorMessage: null,
			};
		case "USER_CART_IS_ERROR":
			return {
				...state,
				cartIsLoading: false,
				cartErrorMessage: action.payload,
			};
		case "PAYMENT_IS_LOADING":
			return {
				...state,
				paymentIsLoading: true,
				paymentErrorMessage: null,
			};
		case "PAYMENT_IS_FETCHING":
			return {
				...state,
				paymentIsLoading: true,
				paymentErrorMessage: null,
			};
		case "PAYMENT_IS_SUCCESS":
			return {
				...state,
				paymentIsLoading: false,
				paymentErrorMessage: null,
			};
		case "PAYMENT_IS_ERROR":
			return {
				...state,
				paymentIsLoading: false,
				paymentErrorMessage: action.payload,
			};
		case "GENERAL_IS_LOADING":
			return {
				...state,
				generalIsLoading: true,
				generalErrorMessage: null,
			};
		case "GENERAL_IS_SUCCESS":
			return {
				...state,
				generalIsLoading: false,
				generalErrorMessage: null,
			};
		case "GENERAL_IS_ERROR":
			return {
				...state,
				generalIsLoading: false,
				generalErrorMessage: action.payload,
			};
		default:
			return state;
	}
};

export default errorReducer;
