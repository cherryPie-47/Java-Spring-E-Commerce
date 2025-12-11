import { PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useState } from "react";
import Skeleton from "../shared/Skeleton";
import { formatPrice } from "../../utils/formatPrice";
function PaymentForm({ clientSecret, totalPrice }) {
	const stripe = useStripe();
	const elements = useElements();
	const { errorMessage, setErrorMessage } = useState("");
	const paymentElementOptions = {
		layout: "tabs",
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		if (!stripe || !elements) {
			return;
		}

		// Validate the state of the Payment Element
		const { error: submitError } = await elements.submit();

		const { error } = await stripe.confirmPayment({
			elements,
			clientSecret,
			confirmParams: {
                // After confirming the payment, we'll redirect the user to order confirm page
				return_url: `${import.meta.env.VITE_FRONT_END_URL}/order-confirm`,  
			},
		});

		if (error) {
			setErrorMessage(error.message);
			return false;
		}
	};

	const isLoading = !clientSecret || !stripe || !elements;
	return (
		<form onSubmit={handleSubmit} className="w-md lg:w-lg mx-auto p-4">
			<h2 className="text-xl font-semibold mb-4 text-slate-700">Payment Information</h2>
			{isLoading ? (
				<Skeleton />
			) : (
				<>
					{clientSecret && <PaymentElement options={paymentElementOptions} />}
					{errorMessage && <div className="text-rose-500 mt-2">{errorMessage}</div>}

					<button
						disabled={!stripe || isLoading}
						className="text-white w-full bg-slate-700 rounded-md font-bold px-5 py-2.5 mt-4 mb-10 cursor-pointer hover:bg-slate-800 hover:text-slate-200 duration-150 disabled:opacity-50"
					>
						{!isLoading ? `Pay ${formatPrice(Number(totalPrice))}` : "Processing"}
					</button>
				</>
			)}
		</form>
	);
}

export default PaymentForm;
