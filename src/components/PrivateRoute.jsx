import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

function PrivateRoute({ isPublicPage = false, adminOnly = false }) {
	const { user } = useSelector((state) => state.auth);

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
	if (adminOnly) {
		const isAdmin = user && user.id && user.roles.includes("ROLE_ADMIN");
		return isAdmin ? <Outlet /> : <Navigate to="/" />;
	}
	return user && user.id ? <Outlet /> : <Navigate to="/login" />;
}

export default PrivateRoute;
