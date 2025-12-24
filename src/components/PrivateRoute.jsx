import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";

function PrivateRoute({ isPublicPage = false, authorizedOnly = false }) {
	const { user } = useSelector((state) => state.auth);
	const location = useLocation();

	// Strict user check
	// if (typeof user !== "object" || user === null) {
	// 	return <Navigate to="/login" />;
	// }
	// if (user.constructor !== Object) {
	// 	return <Navigate to="/login" />;
	// }
	// return Object.keys(user).length === 0 ? <Navigate to="/login" /> : <Outlet />;

	if (isPublicPage) {
		return user && user.id ? <Navigate to="/" /> : <Outlet />;
	}
	if (authorizedOnly) {
		const isAdmin = user && user.id && user.roles.includes("ROLE_ADMIN");
		const isSeller = user && user.id && user.roles.includes("ROLE_SELLER");
		if (!isAdmin && !isSeller) {
			return <Navigate to="/" />;
		}
		if (isAdmin) {
			return <Outlet />;
		}
		if (isSeller && !isAdmin) {
			const sellerAllowedPaths = ["/admin/orders", "/admin/products"];
			const sellerAllowed = sellerAllowedPaths.some((path) => location.pathname.startsWith(path));
			if (!sellerAllowed) {
				return <Navigate to="/" replace />;
			}
		}
	}
	return user && user.id ? <Outlet /> : <Navigate to="/login" />;
}

export default PrivateRoute;
