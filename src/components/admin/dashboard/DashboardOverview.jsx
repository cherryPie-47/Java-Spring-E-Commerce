import { Icon } from "@mui/material";
import { formatPrice, formatBigNumber } from "../../../utils/formatPrice";

function DashboardOverview({ title, amount, Icon, isCurrency = false }) {
	const convertedAmount = isCurrency ? formatBigNumber(Number(amount)) : Number(amount);

	return (
		<div className="w-full xl:w-80 text-center md:text-start px-5 py-8 space-y-4">
			<div className="flex justify-center md:justify-start items-center gap-2">
				<h3 className="uppercase text-2xl text-slate-700 font-semibold">{title}</h3>
				<Icon className="text-slate-800 text-2xl" />
			</div>

			<h1 className="font-bold text-slate-800 text-3xl">{convertedAmount}</h1>
		</div>
	);
}

export default DashboardOverview;
