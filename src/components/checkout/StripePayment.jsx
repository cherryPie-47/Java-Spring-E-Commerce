import { Alert, AlertTitle } from "@mui/material";

function StripePayment() {
	return (
		<div className="h-96 flex justify-center items-center">
			<Alert severity="warning" variant="filled" style={{ maxWidth: "400px" }}>
				<AlertTitle style={{ fontWeight: "bold" }}>Stripe Unavailable</AlertTitle>
				Stripe payment method is unavailable. Please use another payment method.
			</Alert>
		</div>
	);
}

export default StripePayment;
