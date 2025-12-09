import { formatPrice, formatPriceCalculation } from "../../utils/formatPrice";
function OrderSummary({ totalPrice, cart, selectedAddress, paymentMethod }) {
	return (
		<div className="w-3/4 px-4 mx-auto mb-8">
			<div className="flex flex-wrap">
				<div className="w-full lg:w-8/12 pr-4">
					<div className="space-y-4">
						<div className="border border-gray-200 rounded-lg shadow-sm p-4">
							<h2 className="text-2xl font-semibold mb-2">Billing Address</h2>
							<p>
								<strong>Building Name: </strong>
								{selectedAddress?.building}
							</p>
							<p>
								<strong>Street: </strong>
								{selectedAddress?.street}
							</p>
							<p>
								<strong>City: </strong>
								{selectedAddress?.state}
							</p>
							<p>
								<strong>Zipcode: </strong>
								{selectedAddress?.zipcode}
							</p>
							<p>
								<strong>Country: </strong>
								{selectedAddress?.country}
							</p>
						</div>

						<div className="border border-gray-200 rounded-lg shadow-sm p-4">
							<h2 className="text-2xl font-semibold mb-2">Payment Method</h2>
							<p>
								<strong>Method: </strong>
								{paymentMethod}
							</p>
						</div>

						<div className="border border-gray-200 rounded-lg shadow-sm p-4">
							<h2 className="text-2xl font-semibold mb-2">Order Items</h2>
							<div className="space-y-2">
								{cart.map((cartItem) => (
									<div key={cartItem.productId} className="flex items-center">
										<img
											src={`${import.meta.env.VITE_BACK_END_URL}/images/${cartItem?.image}`}
											alt="product"
											className="w-12 h-12 rounded"
										></img>
										<div className="text-slate-500">
											<p>{cartItem?.productName}</p>
											<p>
												{cartItem?.quantity} x ${formatPrice(cartItem?.specialPrice)} ={" "}
												{formatPrice(formatPriceCalculation(cartItem?.quantity, cartItem?.specialPrice))}
											</p>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>

				<div className="w-full lg:w-4/12 mt-4 lg:mt-0">
					<div className="border border-gray-200 rounded-lg shadow-sm p-4 space-y-4">
						<h2 className="text-2xl font-semibold mb-2">Order Summary</h2>

						<div className="space-y-2">
							<div className="flex justify-between">
								<span>Products</span>
								<span>{formatPrice(totalPrice)}</span>
							</div>

							<div className="flex justify-between">
								<span>Tax (0%)</span>
								<span>{formatPrice(0)}</span>
							</div>

							<div className="flex justify-between font-semibold">
								<span>Subtotal</span>
								<span>{formatPrice(totalPrice)}</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default OrderSummary;
