import api from "../../api/api";

const fetchProducts = (queryString) => async (dispatch) => {
	try {
		dispatch({
			type: "PRODUCTS_IS_FETCHING",
		});

		const response = await api.get(`/public/products?${queryString}`);
		const { data } = response;
		dispatch({
			type: "FETCH_PRODUCTS",
			payload: data.content,
			pageNumber: data.pageNumber,
			pageSize: data.pageSize,
			totalElement: data.totalElement,
			totalPages: data.totalPages,
			lastPage: data.lastPage,
		});

		dispatch({
			type: "PRODUCTS_IS_SUCCESS",
		});
	} catch (error) {
		dispatch({
			type: "PRODUCTS_IS_ERROR",
			payload: error?.response?.data?.message || "Fail to fetch the products",
		});
		console.log(error);
	}
};

const fetchCategories = (queryString) => async (dispatch) => {
	try {
		dispatch({
			type: "CATEGORIES_IS_FETCHING",
		});

		const response = await api.get(`/public/categories`);
		const { data } = response;
		dispatch({
			type: "FETCH_CATEGORIES",
			payload: data.content,
			pageNumber: data.pageNumber,
			pageSize: data.pageSize,
			totalElement: data.totalElement,
			totalPages: data.totalPages,
			lastPage: data.lastPage,
		});

		dispatch({
			type: "CATEGORIES_IS_SUCCESS",
		});
	} catch (error) {
		dispatch({
			type: "CATEGORIES_IS_ERROR",
			payload: error?.response?.data?.message || "Fail to fetch the categories",
		});
	}
};

const addToCart =
	(data, qty = 1, toast) =>
	(dispatch, getState) => {
		// Find the product
		const { products } = getState().products; //getState() return the current state tree (the whole store)
		const getProduct = products.find((product) => product.productId === data.productId);

		// Check for stocks
		const isEnoughQuantity = getProduct.quantity >= qty;

		// Add to cart
		if (isEnoughQuantity) {
			dispatch({
				type: "ADD_TO_CART",
				payload: {
					...data,
					quantity: qty,
				},
			});
			toast.success(`${data?.productName} added to the cart`);
			localStorage.setItem("cartItems", JSON.stringify(getState().carts.cart));
		} else {
			// If cannot, toast error
			toast.error("Out of stock");
		}
	};

const updateCartQuantity =
	(data, amount, currQuantity, setCurrQuantity, toast) => (dispatch, getState) => {
		const { products } = getState().products;
		const getProduct = products.find((product) => product.productId === data.productId);

		const isAmountValid = currQuantity + amount > 0;
		const isEnoughQuantity = getProduct.quantity >= currQuantity + amount;

		if (!isAmountValid) {
			return toast.error("Quantity cannot be 0");
		}
		if (isEnoughQuantity) {
			const newQuantity = currQuantity + amount;
			setCurrQuantity(newQuantity);

			dispatch({
				type: "ADD_TO_CART",
				payload: {
					...data,
					quantity: newQuantity,
				},
			});
			localStorage.setItem("cartItems", JSON.stringify(getState().carts.cart));
		} else {
			toast.error("Quantity Reached to Limit");
		}
	};

const removeItemFromCart = (data, toast) => (dispatch, getState) => {
	const { products } = getState().products;
	const getProduct = products.find((product) => product.productId === data.productId);

	if (getProduct) {
		dispatch({
			type: "REMOVE_FROM_CART",
			payload: data,
		});
		localStorage.setItem("cartItems", JSON.stringify(getState().carts.cart));
		toast.success(`${getProduct.productName} removed from cart`);
	}
};

const authenticateSigninUser =
	(sendData, reset, navigate, setLoader, toast) => async (dispatch) => {
		try {
			setLoader(true);
			dispatch({
				type: "GENERAL_IS_LOADING",
			});
			const response = await api.post("/auth/signin", sendData);
			const { data } = response;

			dispatch({
				type: "LOGIN_USER",
				payload: data,
			});
			localStorage.setItem("auth", JSON.stringify(data));

			dispatch({
				type: "GENERAL_IS_SUCCESS",
			});
			reset();
			toast.success("Login Success");
			navigate("/");
		} catch (error) {
			console.log(error);
			dispatch({
				type: "GENERAL_IS_ERROR",
				payload: error?.response?.data?.message || "Internal Server Error",
			});
			toast.error(error?.response?.data?.message || "Internal Server Error");
		} finally {
			setLoader(false);
		}
	};

const registerUser = (sendData, reset, navigate, setLoader, toast) => async (dispatch) => {
	try {
		dispatch({
			type: "GENERAL_IS_LOADING",
		});
		setLoader(true);
		const response = await api.post("/auth/signup", sendData);
		const { data } = response;

		dispatch({
			type: "GENERAL_IS_SUCCESS",
		});
		reset();
		toast.success(data?.message || "User Registered Successfully");
		navigate("/login");
	} catch (error) {
		console.log(error);
		dispatch({
			type: "GENERAL_IS_ERROR",
			payload: error?.response?.data?.message || "Internal Server Error",
		});
		toast.error(error?.response?.data?.message || "Internal Server Error");
	} finally {
		setLoader(false);
	}
};

const logoutUser = (navigate) => (dispatch) => {
	dispatch({
		type: "LOGOUT_USER",
	});
	localStorage.removeItem("auth");
	navigate("/login");
};

// We want to keep the AddressModal to open when the action fail, so "setOpenAddressModal" is needed in this action
const addOrUpdateAddress =
	(sendData, addressId, setOpenAddressModal, setLoader, toast) => async (dispatch) => {
		try {
			dispatch({
				type: "GENERAL_IS_LOADING",
			});
			setLoader(true);
			if (!addressId) {
				await api.post("/users/address", sendData); // Authentication cookie is automatically added to the request
			} else {
				await api.put(`/users/addresses/${addressId}`, sendData);
			}

			// const { user } = getState().auth; For token-based authentication, manually set the header with JWT token
			// const { data } = await api.post("/address", sendData, {
			//     headers: {Authorization: "Bearer" + user.jwtToken};
			// });

			setOpenAddressModal(false); // Close the pop-up if success
			dispatch(fetchUserAddresses()); // Update Redux store after addition/update
			dispatch({
				type: "GENERAL_IS_SUCCESS",
			});
			toast.success("Address saved successfully");
		} catch (error) {
			console.log(error);
			dispatch({
				type: "GENERAL_IS_ERROR",
				payload: error?.response?.data?.message || "Fail to add/update address to user",
			});
			toast.error(error?.response?.data?.message || "Fail to add/update address to user");
		} finally {
			setLoader(false);
		}
	};

const fetchUserAddresses = () => async (dispatch, getState) => {
	try {
		dispatch({
			type: "GENERAL_IS_LOADING",
		});

		const response = await api.get("/users/addresses");
		const { data } = response;
		dispatch({
			type: "FETCH_ADDRESSES",
			payload: data.addresses,
		});
		localStorage.setItem("addresses", JSON.stringify(getState().auth.addresses));
		dispatch({
			type: "GENERAL_IS_SUCCESS",
		});
	} catch (error) {
		console.log(error);
		dispatch({
			type: "GENERAL_IS_ERROR",
			payload: error?.response?.data?.message || "Fail to fetch the addresses",
		});
	}
};

const selectUserAddress =
	(sendData = {}) =>
	(dispatch) => {
		dispatch({
			type: "SELECT_ADDRESS",
			payload: sendData,
		});
		localStorage.setItem("selectedAddress", JSON.stringify(sendData));
	};

const deleteUserAddress = (sendData, toast) => async (dispatch, getState) => {
	try {
		dispatch({
			type: "GENERAL_IS_LOADING",
		});

		const response = await api.delete(`/users/addresses/${sendData}`);
		const { data } = response;

		dispatch({
			type: "DELETE_ADDRESS",
			payload: data,
		});
		localStorage.setItem("addresses", JSON.stringify(getState().auth.addresses));
		dispatch(fetchUserAddresses()); // Update Redux store after deletion
		dispatch({
			type: "GENERAL_IS_SUCCESS",
		});
		toast.success("Address deleted successfully");
	} catch (error) {
		console.log(error);
		dispatch({
			type: "GENERAL_IS_ERROR",
			payload: error?.response?.data?.message || "Fail to delete the addresses",
		});
		toast.error("Fail to delete the addresses");
	}
};

const selectPaymentMethod = (sendData) => (dispatch) => {
	dispatch({
		type: "SELECT_PAYMENT_METHOD",
		payload: sendData,
	});
};

const createUserCart = (sendCartItems) => async (dispatch) => {
	try {
		dispatch({
			type: "USER_CART_IS_LOADING",
		});
		await api.post("/users/cart", sendCartItems);
		await dispatch(getUserCart());
		dispatch({
			type: "USER_CART_IS_SUCCESS",
		});
	} catch (error) {
		console.log(error);
		dispatch({
			type: "GENERAL_IS_ERROR",
			payload: error?.response?.data?.message || "Fail to update cart items",
		});
	}
};

const getUserCart = () => async (dispatch, getState) => {
	try {
		dispatch({
			type: "USER_CART_IS_FETCHING",
		});
		const response = await api.get("/users/cart");
		const { data } = response;

		dispatch({
			type: "FETCH_USER_CART",
			payload: data,
		});
		localStorage.setItem("cartItems", JSON.stringify(getState().carts.cart));
		dispatch({
			type: "USER_CART_IS_SUCCESS",
		});
	} catch (error) {
		console.log(error);
		dispatch({
			type: "USER_CART_IS_ERROR",
			payload: error?.response?.data?.message || "Fail to fetch user cart",
		});
	}
};

const stripeCreatePaymentSecret = (sendData) => async (dispatch, getState) => {
	try {
		dispatch({
			type: "PAYMENT_IS_LOADING",
		});
		const selectedAddress = JSON.parse(localStorage.getItem("selectedAddress"));
		sendData.addressId = selectedAddress.addressId;
		sendData.building = selectedAddress.building;
		sendData.street = selectedAddress.street;
		sendData.state = selectedAddress.state;
		sendData.country = selectedAddress.country;
		sendData.zipcode = selectedAddress.zipcode;
		const response = await api.post("users/order/stripe-client-secret", sendData);
		const { data } = response;

		dispatch({
			type: "FETCH_CLIENT_SECRET",
			payload: data,
		});
		localStorage.setItem("clientSecret", JSON.stringify(getState().auth.clientSecret));
		dispatch({
			type: "PAYMENT_IS_SUCCESS",
		});
	} catch (error) {
		console.log(error);
		dispatch({
			type: "PAYMENT_IS_ERROR",
			payload: error?.response?.data?.message || "Fail to create Stripe client secret",
		});
	}
};

const stripePaymentConfirmation = (sendData, toast) => async (dispatch) => {
	try {
		dispatch({
			type: "PAYMENT_IS_LOADING",
		});
		const selectedAddress = JSON.parse(localStorage.getItem("selectedAddress"));
		sendData.addressId = selectedAddress.addressId;
		const response = await api.post("users/order/payments/online", sendData);
		if (response.data) {
			localStorage.removeItem("cartItems");
			localStorage.removeItem("clientSecret");
			dispatch({
				type: "CLEAR_USER_CART",
			});
			dispatch({
				type: "REMOVE_CLIENT_SECRET_AND_ADDRESS",
			});
			dispatch({
				type: "PAYMENT_IS_SUCCESS",
			});
			toast.success("Order Accepted");
		} else {
			dispatch({
				type: "PAYMENT_IS_ERROR",
			});
			setErrorMessage("Payment failed, please try again");
		}
	} catch (error) {
		dispatch({
			type: "PAYMENT_IS_ERROR",
		});
		console.log(error);
		toast.error("Payment failed, please try again");
	}
};
export {
	fetchProducts,
	fetchCategories,
	addToCart,
	updateCartQuantity,
	removeItemFromCart,
	authenticateSigninUser,
	registerUser,
	logoutUser,
	addOrUpdateAddress,
	fetchUserAddresses,
	selectUserAddress,
	deleteUserAddress,
	selectPaymentMethod,
	createUserCart,
	getUserCart,
	stripeCreatePaymentSecret,
	stripePaymentConfirmation,
};
