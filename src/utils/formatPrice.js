function formatPrice(amount) {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
	}).format(amount);
}

function formatBigNumber(amount) {
	if (amount >= 1e9) {
		return (amount / 1e9).toFixed(1) + "B";
	}
	if (amount >= 1e6) {
		return (amount / 1e6).toFixed(1) + "M";
	}
	if (amount >= 1e3) {
		return (amount / 1e3).toFixed(1) + "k";
	} else {
		return formatPrice(amount);
	}
}

function formatPriceCalculation(quantity, price) {
	return Number(quantity) * Number(price).toFixed(2);
}

export { formatPrice, formatBigNumber, formatPriceCalculation };
