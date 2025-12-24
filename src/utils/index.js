import { FaBoxOpen, FaHome, FaShoppingCart, FaStore, FaThList } from "react-icons/fa";
import { bannerImg1, bannerImg2, bannerImg3 } from "./contant";

const bannersList = [
	{
		id: 1,
		image: bannerImg1,
		title: "Home Comfort",
		subtitle: "Living Room",
		description: "Upgrade your space with cozy and stylish sofas",
	},
	{
		id: 2,
		image: bannerImg2,
		title: "Entertainment Hub",
		subtitle: "Smart TV",
		description: "Enhance your leisure time with this latest piece of technology",
	},
	{
		id: 3,
		image: bannerImg3,
		title: "Playful Pick",
		subtitle: "Kid's Clothing",
		description: "Bright and fun styles for kids, up to 20% off",
	},
];

const adminNagivation = [
	{
		name: "Dashboard",
		href: "/admin",
		icon: FaHome,
		isSelected: true,
	},
	{
		name: "Orders",
		href: "/admin/orders",
		icon: FaShoppingCart,
	},
	{
		name: "Products",
		href: "/admin/products",
		icon: FaBoxOpen,
	},
	{
		name: "Categories",
		href: "/admin/categories",
		icon: FaThList,
	},
	{
		name: "Sellers",
		href: "/admin/sellers",
		icon: FaStore,
	},
];

const sellerNagivation = [
	{
		name: "Orders",
		href: "/admin/orders",
		icon: FaShoppingCart,
		isSelected: true,
	},
	{
		name: "Products",
		href: "/admin/products",
		icon: FaBoxOpen,
	},
];

export { bannersList, adminNagivation, sellerNagivation };
