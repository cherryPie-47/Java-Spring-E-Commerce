import { Alert, AlertTitle } from "@mui/material";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useDispatch, useSelector } from "react-redux";
import PaymentForm from "./PaymentForm";
import { stripeCreatePaymentSecret } from "../../store/actions";
import { useEffect } from "react";

const stripePromise = loadStripe(String(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY));

function StripePayment() {
	const dispatch = useDispatch();
	const { clientSecret, user, selectedAddress } = useSelector((state) => state.auth);
	const { totalPrice } = useSelector((state) => state.carts);
	const { stripeIsLoading, stripeErrorMessage } = useSelector((state) => state.errors);

	useEffect(() => {
		if (!clientSecret) {
			const sendData = {
				amount: Number(totalPrice) * 100, // Stripe works on the smallest scale of currency - cent not usd
				currency: "usd",
				email: user.email,
				username: `${user.username}`,
				description: `Order for ${user.email}`,
				addressId: null,
				building: null,
				street: null,
				state: null,
				country: null,
				zipcode: null,
				metadata: {
					test: "1",
				},
			};
			dispatch(stripeCreatePaymentSecret(sendData));
		}
	}, [clientSecret]);

	return (
		<div className="h-max flex justify-center items-center">
			{clientSecret && (
				<Elements stripe={stripePromise} options={{ clientSecret }}>
					<PaymentForm clientSecret={clientSecret} totalPrice={totalPrice} />
				</Elements>
			)}
		</div>
	);
}

export default StripePayment;
