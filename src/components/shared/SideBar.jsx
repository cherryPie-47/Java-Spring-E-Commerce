import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { FaTachometerAlt } from "react-icons/fa";
import { adminNagivation, sellerNagivation } from "../../utils";
import classNames from "classnames";

function SideBar({ isProfileLayout = false }) {
	const pathname = useLocation().pathname;
	const { user } = useSelector((state) => state.auth);
	const isAdmin = user && user.id && user.roles.includes("ROLE_ADMIN");

	const sideBarLayout = isAdmin ? adminNagivation : sellerNagivation;

	return (
		<div className="flex flex-col grow overflow-y-auto bg-custom-gradient2 gap-y-7 px-6 pb-4">
			<div className="flex h-16 shrink-0 gap-x-3 pt-2">
				<FaTachometerAlt className="h-8 w-8 text-indigo-500" />
				<h1 className="text-white text-xl font-bold">{isAdmin ? "Admin Panel" : "Seller Panel"}</h1>
			</div>

			<nav className="flex flex-1 flex-col">
				<ul role="list" className="flex flex-1 flex-col gap-y-7">
					<li>
						<ul role="list" className="mx-2 space-y-4">
							{sideBarLayout.map((item) => (
								<li key={item.name}>
									<Link
										to={item.href}
										className={classNames(
											pathname === item.href
												? "bg-blue-500 text-white"
												: "text-slate-400 hover:text-white hover:bg-slate-800",
											"group flex text-sm font-semibold rounded-md leading-6 gap-x-3 p-2"
										)}
									>
										<item.icon className="text-2xl" />
										{item.name}
									</Link>
								</li>
							))}
						</ul>
					</li>
				</ul>
			</nav>
		</div>
	);
}

export default SideBar;
