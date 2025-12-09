function formatPrice(amount) {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
	}).format(amount);
}

function formatPriceCalculation(quantity, price) {
	return Number(quantity) * Number(price).toFixed(2);
}

export { formatPrice, formatPriceCalculation };
