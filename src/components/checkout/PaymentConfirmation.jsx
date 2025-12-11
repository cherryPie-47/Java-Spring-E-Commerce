import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import Skeleton from "../shared/Skeleton";
import { FaCheckCircle } from "react-icons/fa";
import { stripePaymentConfirmation } from "../../store/actions";
import toast from "react-hot-toast";

function PaymentConfirmation() {
	const location = useLocation().search;
	const searchParams = new URLSearchParams(location);
	const dispatch = useDispatch();
	const { cart } = useSelector((state) => state.carts);
	const { paymentIsLoading, paymentErrorMessage } = useSelector((state) => state.errors);

	// After redirection, Stripe will automatically attach additional params to the url
	const paymentIntent = searchParams.get("payment_intent");
	const clientSecret = searchParams.get("payment_intent_client_secret");
	const redirectStatus = searchParams.get("redirect_status");

	useEffect(() => {
		if (paymentIntent && clientSecret && redirectStatus && cart && cart?.length > 0) {
			const sendData = {
				addressId: null,
				pgName: "Stripe",
				pgPaymentId: paymentIntent,
				pgStatus: redirectStatus,
				pgResponseMessage: "Payment successful",
			};
			dispatch(stripePaymentConfirmation(sendData, toast));
		}
	}, [paymentIntent, clientSecret, redirectStatus]);
	return (
		<div className="min-h-screen flex items-center justify-center">
			{paymentIsLoading ? (
				<div className="min-w-md max-w-xl mx-auto">
					<Skeleton />
				</div>
			) : (
				<div className="min-w-sm max-w-md text-center rounded-lg shadow-lg p-8 mx-auto">
					<div className="flex justify-center text-green-500 mb-4">
						<FaCheckCircle size={64} />
					</div>
					<h2 className="text-3xl font-bold text-slate-800 mb-2">Payment Successful</h2>
					<p className="text-xl text-slate-600 mb-6">
						Thank you for your purchase! Your payment was successful, we are processing your order.
					</p>
				</div>
			)}
		</div>
	);
}

export default PaymentConfirmation;
