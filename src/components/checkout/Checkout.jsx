import { Button, Step, StepLabel, Stepper } from "@mui/material";
import { useEffect, useState } from "react";
import AddressInfo from "./AddressInfo";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserAddresses } from "../../store/actions";
import Skeleton from "../shared/Skeleton";
import ErrorPage from "../shared/ErrorPage";
import PaymentMethod from "./PaymentMethod";
import OrderSummary from "./OrderSummary";
import StripePayment from "./StripePayment";
import PaypalPayment from "./PayPalPayment";

function Checkout() {
	const steps = ["Address", "Payment Method", "Order Summary", "Payment"];
	const [activeStep, setActiveStep] = useState(0);
	const { generalIsLoading, generalErrorMessage } = useSelector((state) => state.errors);
	const { addresses, selectedAddress } = useSelector((state) => state.auth);
	const { paymentMethod } = useSelector((state) => state.payment);
	const { cart, totalPrice } = useSelector((state) => state.carts);

	const handleBack = () => {
		if (activeStep >= 1) {
			setActiveStep((currStep) => currStep - 1);
		}
	};
	const handleNext = () => {
		if (activeStep < steps.length) {
			setActiveStep((currStep) => currStep + 1);
		}
	};

	const dispatch = useDispatch();
	useEffect(() => {
		dispatch(fetchUserAddresses());
	}, [dispatch]);

	return (
		<div className="min-h-[calc(100vh-100px)] flex flex-col justify-center items-center py-14">
			<Stepper activeStep={activeStep} alternativeLabel className="min-w-full">
				{steps.map((label, index) => (
					<Step key={index}>
						<StepLabel>{label}</StepLabel>
					</Step>
				))}
			</Stepper>

			{generalIsLoading ? (
				<div className="lg:w-1/2 flex items-center justify-center mx-auto">
					<Skeleton />
				</div>
			) : (
				<div className="mt-5 w-full">
					{activeStep === 0 && <AddressInfo addresses={addresses} />}
					{activeStep === 1 && <PaymentMethod />}
					{activeStep === 2 && (
						<OrderSummary
							cart={cart}
							totalPrice={totalPrice}
							selectedAddress={selectedAddress}
							paymentMethod={paymentMethod}
						/>
					)}
					{activeStep === 3 && <>{paymentMethod === "Stripe" ? <StripePayment /> : <PaypalPayment />}</>}
				</div>
			)}

			<div
				style={{ boxShadow: "0 -2px 4px rgba(100, 100, 100, 0.15)" }}
				className="flex justify-between items-center fixed z-50 h-24 bottom-0 left-0 w-full bg-white border-slate-500 px-4 py-4"
			>
				<Button variant="outlined" disabled={activeStep === 0} onClick={handleBack}>
					Back
				</Button>
				{activeStep < steps.length - 1 && (
					<button
						onClick={handleNext}
						disabled={
							generalErrorMessage || // Proceed button will be disabled when there is errorMessage, or no selectedAddress, or no paymentMethod
							(activeStep === 0 ? !selectedAddress?.addressId : activeStep === 1 ? !paymentMethod : false)
						}
						className={`bg-blue-500 font-semibold rounded-md text-white h-10 px-6 cursor-pointer  transition duration-150
                            hover:bg-blue-600 hover:text-gray-200
                            disabled:opacity-60
                            disabled:cursor-not-allowed
                            disabled:hover:bg-blue-500 disabled:hover:text-white
						}
                        }`}
					>
						Proceed
					</button>
				)}
			</div>

			{generalErrorMessage && <ErrorPage message={generalErrorMessage} />}
		</div>
	);
}

export default Checkout;
