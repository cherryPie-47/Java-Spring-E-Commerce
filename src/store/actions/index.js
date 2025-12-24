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
			totalElements: data.totalElements,
			totalPages: data.totalPages,
			lastPage: data.lastPage,
		});

		dispatch({
			type: "PRODUCTS_IS_SUCCESS",
		});
	} catch (error) {
		dispatch({
			type: "PRODUCTS_IS_ERROR",
			payload: error?.response?.data || "Fail to fetch the products",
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
			payload: error?.response?.data || "Fail to fetch the categories",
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
				payload: error?.response?.data || "Internal Server Error",
			});
			toast.error(error?.response?.data || "Internal Server Error");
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
		toast.success(data || "User Registered Successfully");
		navigate("/login");
	} catch (error) {
		console.log(error);
		dispatch({
			type: "GENERAL_IS_ERROR",
			payload: error?.response?.data || "Internal Server Error",
		});
		toast.error(error?.response?.data || "Internal Server Error");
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
			dispatch({
				type: "GENERAL_IS_SUCCESS",
			});
			await dispatch(fetchUserAddresses()); // Update Redux store after addition/update
			toast.success("Address saved successfully");
		} catch (error) {
			console.log(error);
			dispatch({
				type: "GENERAL_IS_ERROR",
				payload: error?.response?.data || "Fail to add/update address to user",
			});
			toast.error(error?.response?.data || "Fail to add/update address to user");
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
			payload: error?.response?.data || "Fail to fetch the addresses",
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
		dispatch({
			type: "GENERAL_IS_SUCCESS",
		});
		await dispatch(fetchUserAddresses()); // Update Redux store after deletion
		toast.success("Address deleted successfully");
	} catch (error) {
		console.log(error);
		dispatch({
			type: "GENERAL_IS_ERROR",
			payload: error?.response?.data || "Fail to delete the addresses",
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
			payload: error?.response?.data || "Fail to update cart items",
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
			payload: error?.response?.data || "Fail to fetch user cart",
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
			payload: error?.response?.data || "Fail to create Stripe client secret",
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
				payload: error?.response?.data || "Payment failed, please try again",
			});
		}
	} catch (error) {
		dispatch({
			type: "PAYMENT_IS_ERROR",
			payload: error?.response?.data || "Payment failed, please try again",
		});
		console.log(error);
		toast.error("Payment failed, please try again");
	}
};

const fetchDashboardAnalytics = () => async (dispatch) => {
	try {
		dispatch({
			type: "GENERAL_IS_LOADING",
		});
		const response = await api.get("admin/app/analytics");
		const { data } = response;

		dispatch({
			type: "FETCH_ANALYTICS",
			payload: data,
		});
		dispatch({
			type: "GENERAL_IS_SUCCESS",
		});
	} catch (error) {
		console.log(error);
		dispatch({
			type: "GENERAL_IS_ERROR",
			payload: error?.response?.data || "Failed to fetch analytics data",
		});
	}
};

const fetchDashboardOrders = (queryString, isAdmin) => async (dispatch) => {
	try {
		dispatch({
			type: "GENERAL_IS_LOADING",
		});
		let response;
		if (isAdmin) {
			response = await api.get(`/admin/orders?${queryString}`);
		} else {
			response = await api.get(`/seller/orders?${queryString}`);
		}
		const { data } = response;
		dispatch({
			type: "FETCH_DASHBOARD_ORDERS",
			payload: data.content,
			pageNumber: data.pageNumber,
			pageSize: data.pageSize,
			totalElements: data.totalElements,
			totalPages: data.totalPages,
			lastPage: data.lastPage,
		});

		dispatch({
			type: "GENERAL_IS_SUCCESS",
		});
	} catch (error) {
		dispatch({
			type: "GENERAL_IS_ERROR",
			payload: error?.response?.data || "Failed to fetch dashboard orders",
		});
		console.log(error);
	}
};
const updateDashboardOrderStatus =
	(orderId, newOrderStatus, isAdmin, setOpen, setLoader, toast) => async (dispatch) => {
		try {
			setLoader(true);
			dispatch({
				type: "GENERAL_IS_LOADING",
			});
			let response;
			if (isAdmin) {
				response = await api.put(`/admin/orders/${orderId}/status`, {
					orderStatus: newOrderStatus,
				});
			} else {
				response = await api.put(`/seller/orders/${orderId}/status`, {
					orderStatus: newOrderStatus,
				});
			}
			const { data } = response;
			dispatch({
				type: "UPDATE_ORDER_STATUS",
				payload: data,
			});

			dispatch({
				type: "GENERAL_IS_SUCCESS",
			});
			setOpen(false);
			toast.success("Order status updated successfully");
		} catch (error) {
			dispatch({
				type: "GENERAL_IS_ERROR",
				payload: error?.response?.data || "Failed to update order status",
			});
			console.log(error);
			setOpen(false);
			toast.error("Failed to update order status");
		} finally {
			setLoader(false);
		}
	};

const fetchDashboardProducts = (queryString, isAdmin) => async (dispatch) => {
	try {
		dispatch({
			type: "PRODUCTS_IS_FETCHING",
		});
		let response;
		if (isAdmin) {
			response = await api.get(`/admin/products?${queryString}`);
		} else {
			response = await api.get(`/seller/products?${queryString}`);
		}
		const { data } = response;
		dispatch({
			type: "FETCH_DASHBOARD_PRODUCTS",
			payload: data.content,
			pageNumber: data.pageNumber,
			pageSize: data.pageSize,
			totalElements: data.totalElements,
			totalPages: data.totalPages,
			lastPage: data.lastPage,
		});

		dispatch({
			type: "PRODUCTS_IS_SUCCESS",
		});
	} catch (error) {
		if (error?.response?.data === "There is no product") {
			dispatch({
				type: "PRODUCTS_IS_SUCCESS",
			});
		} else {
			dispatch({
				type: "PRODUCTS_IS_ERROR",
				payload: error?.response?.data || "Failed to fetch the products",
			});
			console.log(error);
		}
	}
};

const addNewDashboardProduct =
	(categoryId, newProduct, isAdmin, reset, setOpen, setLoader, toast) => async (dispatch) => {
		try {
			setLoader(true);
			dispatch({
				type: "PRODUCTS_IS_ADDING",
			});

			let response;
			if (isAdmin) {
				response = await api.post(`/admin/categories/${categoryId}/product`, newProduct);
			} else {
				response = await api.post(`/seller/categories/${categoryId}/product`, newProduct);
			}
			const { data } = response;
			dispatch({
				type: "ADD_DASHBOARD_PRODUCT",
				payload: data,
			});

			dispatch({
				type: "PRODUCTS_IS_SUCCESS",
			});
			reset();
			toast.success("New product added");
			setOpen(false);
		} catch (error) {
			dispatch({
				type: "PRODUCTS_IS_ERROR",
				payload: error?.response?.data || "Failed to add new product",
			});
			console.log(error);
			toast.error("Failed to add new product");
		} finally {
			setLoader(false);
		}
	};

const updateDashboardProduct =
	(productId, updatedProduct, isAdmin, reset, setOpen, setLoader, toast) => async (dispatch) => {
		try {
			setLoader(true);
			dispatch({
				type: "PRODUCTS_IS_LOADING",
			});
			let response;
			if (isAdmin) {
				response = await api.put(`/admin/products/${productId}`, updatedProduct);
			} else {
				response = await api.put(`/seller/products/${productId}`, updatedProduct);
			}
			const { data } = response;
			dispatch({
				type: "UPDATE_DASHBOARD_PRODUCT",
				payload: data,
			});

			dispatch({
				type: "PRODUCTS_IS_SUCCESS",
			});
			reset();
			toast.success("Product updated successfully");
			setOpen(false);
		} catch (error) {
			dispatch({
				type: "PRODUCTS_IS_ERROR",
				payload: error?.response?.data || "Failed to update the product",
			});
			console.log(error);
			toast.error("Failed to update the product");
		} finally {
			setLoader(false);
		}
	};

const deleteDashboardProduct =
	(productId, isAdmin, setOpen, setLoader, toast) => async (dispatch) => {
		try {
			setLoader(true);
			dispatch({
				type: "PRODUCTS_IS_LOADING",
			});
			let response;
			if (isAdmin) {
				response = await api.delete(`/admin/products/${productId}`);
			} else {
				response = await api.delete(`/seller/products/${productId}`);
			}
			const { data } = response;
			dispatch({
				type: "DELETE_DASHBOARD_PRODUCT",
				payload: data,
			});

			dispatch({
				type: "PRODUCTS_IS_SUCCESS",
			});
			toast.success("Product deleted successfully");
			setOpen(false);
		} catch (error) {
			dispatch({
				type: "PRODUCTS_IS_ERROR",
				payload: error?.response?.data || "Failed to delete the product",
			});
			console.log(error);
			toast.error("Failed to delete the product");
		} finally {
			setLoader(false);
		}
	};

const uploadDashboardProductImage =
	(productId, selectedImage, isAdmin, setOpen, setLoader, toast) => async (dispatch) => {
		try {
			setLoader(true);
			dispatch({
				type: "PRODUCTS_IS_LOADING",
			});
			let response;
			if (isAdmin) {
				response = await api.put(`/admin/products/${productId}/image`, selectedImage);
			} else {
				response = await api.put(`/seller/products/${productId}/image`, selectedImage);
			}
			const { data } = response;
			dispatch({
				type: "UPLOAD_DASHBOARD_PRODUCT_IMAGE",
				payload: data,
			});

			dispatch({
				type: "PRODUCTS_IS_SUCCESS",
			});
			toast.success("Product image upload successfully");
			setOpen(false);
		} catch (error) {
			dispatch({
				type: "PRODUCTS_IS_ERROR",
				payload: error?.response?.data || "Failed to upload the product image",
			});
			console.log(error);
			toast.error("Failed to upload the product image");
		} finally {
			setLoader(false);
		}
	};

const fetchDashboardCategories = (queryString) => async (dispatch) => {
	try {
		dispatch({
			type: "CATEGORIES_IS_FETCHING",
		});

		const response = await api.get(`/admin/categories?${queryString}`);
		const { data } = response;
		dispatch({
			type: "FETCH_DASHBOARD_CATEGORIES",
			payload: data.content,
			pageNumber: data.pageNumber,
			pageSize: data.pageSize,
			totalElements: data.totalElements,
			totalPages: data.totalPages,
			lastPage: data.lastPage,
		});

		dispatch({
			type: "CATEGORIES_IS_SUCCESS",
		});
	} catch (error) {
		if (error?.response?.data === "There is no category") {
			dispatch({
				type: "CATEGORIES_IS_SUCCESS",
			});
		} else {
			dispatch({
				type: "CATEGORIES_IS_ERROR",
				payload: error?.response?.data || "Failed to fetch the categories",
			});
			console.log(error);
		}
	}
};

const addNewDashboardCategory =
	(newCategory, reset, setOpen, setLoader, toast) => async (dispatch) => {
		try {
			setLoader(true);
			dispatch({
				type: "CATEGORIES_IS_LOADING",
			});

			const response = await api.post(`/admin/category`, newCategory);
			const { data } = response;
			dispatch({
				type: "ADD_DASHBOARD_CATEGORY",
				payload: data,
			});

			dispatch({
				type: "CATEGORIES_IS_SUCCESS",
			});
			reset();
			toast.success("New category added");
			setOpen(false);
		} catch (error) {
			if (
				error.response.data ===
				`Category with the name of ${newCategory.categoryName} has already existed`
			) {
				dispatch({
					type: "CATEGORIES_IS_SUCCESS",
				});
				toast.error(`Category with the name of ${newCategory.categoryName} has already existed`);
			} else {
				dispatch({
					type: "CATEGORIES_IS_ERROR",
					payload: error?.response?.data || "Failed to add new category",
				});
				console.log(error);
				toast.error("Failed to add new category");
			}
		} finally {
			setLoader(false);
		}
	};

const updateDashboardCategory =
	(categoryId, updatedCategory, reset, setOpen, setLoader, toast) => async (dispatch) => {
		try {
			setLoader(true);
			dispatch({
				type: "CATEGORIES_IS_LOADING",
			});

			const response = await api.put(`/admin/categories/${categoryId}`, updatedCategory);
			const { data } = response;
			dispatch({
				type: "UPDATE_DASHBOARD_CATEGORY",
				payload: data,
			});

			dispatch({
				type: "CATEGORIES_IS_SUCCESS",
			});
			reset();
			toast.success("Category updated successfully");
			setOpen(false);
		} catch (error) {
			dispatch({
				type: "CATEGORIES_IS_ERROR",
				payload: error?.response?.data || "Failed to update the Category",
			});
			console.log(error);
			toast.error("Failed to update the Category");
		} finally {
			setLoader(false);
		}
	};

const deleteDashboardCategory = (categoryId, setOpen, setLoader, toast) => async (dispatch) => {
	try {
		setLoader(true);
		dispatch({
			type: "CATEGORIES_IS_LOADING",
		});

		// This API does not have response data
		const response = await api.delete(`/admin/categories/${categoryId}`);
		const { data } = response;
		dispatch({
			// Somehow fe-fetch didn't work, so we update Redux state manually
			type: "DELETE_DASHBOARD_CATEGORY",
			payload: data,
		});

		dispatch({
			type: "CATEGORIES_IS_SUCCESS",
		});
		toast.success("Category deleted successfully");
		setOpen(false);
	} catch (error) {
		dispatch({
			type: "CATEGORIES_IS_ERROR",
			payload: error?.response?.data || "Failed to delete the category",
		});
		console.log(error);
		toast.error("Failed to delete the category");
	} finally {
		setLoader(false);
	}
};

const fetchDashboardSellers = () => async (dispatch) => {
	try {
		dispatch({
			type: "GENERAL_IS_LOADING",
		});

		const response = await api.get(`/auth/sellers`);
		const { data } = response;
		dispatch({
			type: "FETCH_DASHBOARD_SELLERS",
			payload: data.content,
			pageNumber: data.pageNumber,
			pageSize: data.pageSize,
			totalElements: data.totalElements,
			totalPages: data.totalPages,
			lastPage: data.lastPage,
		});

		dispatch({
			type: "GENERAL_IS_SUCCESS",
		});
	} catch (error) {
		if (error?.response?.data === "There is no seller") {
			dispatch({
				type: "GENERAL_IS_SUCCESS",
			});
		} else {
			dispatch({
				type: "GENERAL_IS_ERROR",
				payload: error?.response?.data || "Failed to fetch the sellers",
			});
			console.log(error);
		}
	}
};

const addNewDashboardSeller = (newSeller, reset, setOpen, setLoader, toast) => async (dispatch) => {
	try {
		setLoader(true);
		dispatch({
			type: "GENERAL_IS_LOADING",
		});
		newSeller = { ...newSeller, roles: ["user", "seller"] };
		await api.post(`/auth/signup`, newSeller);

		dispatch({
			type: "REGISTER_DASHBOARD_SELLER",
		});

		dispatch({
			type: "GENERAL_IS_SUCCESS",
		});
		reset();
		toast.success("Seller registered successfully");
		setOpen(false);
		await dispatch(fetchDashboardSellers());
	} catch (error) {
		dispatch({
			type: "GENERAL_IS_ERROR",
			payload: error?.response?.data || "Failed to register the sellers",
		});
		console.log(error);
	} finally {
		setLoader(false);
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
	fetchDashboardAnalytics,
	fetchDashboardOrders,
	updateDashboardOrderStatus,
	fetchDashboardProducts,
	addNewDashboardProduct,
	updateDashboardProduct,
	deleteDashboardProduct,
	uploadDashboardProductImage,
	fetchDashboardCategories,
	addNewDashboardCategory,
	updateDashboardCategory,
	deleteDashboardCategory,
	fetchDashboardSellers,
	addNewDashboardSeller,
};
