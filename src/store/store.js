import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./reducers/productReducer";
import errorReducer from "./reducers/errorReducer";
import cartReducer from "./reducers/cartReducer";
import authReducer from "./reducers/authReducer";
import paymentMethodReducer from "./reducers/paymentMethodReducer";

const cartItems = localStorage.getItem("cartItems")
	? JSON.parse(localStorage.getItem("cartItems"))
	: [];

const user = localStorage.getItem("auth") ? JSON.parse(localStorage.getItem("auth")) : {};
const addresses = localStorage.getItem("addresses")
	? JSON.parse(localStorage.getItem("addresses"))
	: [];

const initialState = {
	carts: { cart: cartItems },
	auth: { user: user, addresses: addresses },
};

const store = configureStore({
	reducer: {
		products: productReducer,
		errors: errorReducer,
		carts: cartReducer,
		auth: authReducer,
		payment: paymentMethodReducer,
	},
	preloadedState: initialState,
});

export default store;
