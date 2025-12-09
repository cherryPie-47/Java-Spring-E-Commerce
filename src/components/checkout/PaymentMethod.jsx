import { FormControl, FormControlLabel, FormLabel, Radio, RadioGroup } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { createUserCart, selectPaymentMethod } from "../../store/actions";
import { useEffect } from "react";

function PaymentMethod() {
	const { paymentMethod } = useSelector((state) => state.payment);
	const { cart, cartId } = useSelector((state) => state.carts);
	const { cartIsLoading, cartErrorMessage } = useSelector((state) => state.errors);
	const dispatch = useDispatch();
	const handlePaymentMethod = (method) => {
		dispatch(selectPaymentMethod(method));
	};
	useEffect(() => {
		if (cart.length > 0 && !cartId && !cartErrorMessage) {
			const sendCartItems = cart.map((cartItem) => {
				return {
					productId: cartItem.productId,
					productName: cartItem.productName,
					quantity: cartItem.quantity,
					discount: cartItem.discount,
					specialPrice: cartItem.specialPrice,
				};
			});
			dispatch(createUserCart(sendCartItems));
		}
	}, [dispatch, cartId]);
	return (
		<div className="min-w-sm max-w-md mx-auto p-5 bg-white shadow-md rounded-lg border border-gray-200 mt-16">
			<h1 className="text-2xl font-semibold mb-4">Payment Method</h1>
			<FormControl>
				<FormLabel id="demo-controlled-radio-buttons-group" className="text-2xl font-semibold mb-4">
					Select your preferred payment method
				</FormLabel>
				<RadioGroup
					aria-label="payment method"
					name="paymentMethod"
					value={paymentMethod}
					onChange={(e) => handlePaymentMethod(e.target.value)}
				>
					<FormControlLabel
						value="Stripe"
						control={<Radio color="primary" />}
						className="text-slate-700"
						label="Stripe"
					/>
					<FormControlLabel
						value="PayPal"
						control={<Radio color="primary" />}
						className="text-slate-700"
						label="PayPal"
					/>
				</RadioGroup>
			</FormControl>
		</div>
	);
}

export default PaymentMethod;
