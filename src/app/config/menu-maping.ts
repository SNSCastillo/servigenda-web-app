import type { IconType } from "react-icons";
import {
	HiCalendarDays,
	HiCog6Tooth,
	HiMiniTruck,
	HiShoppingBag,
	HiUserGroup,
	HiUsers,
} from "react-icons/hi2";
import { IoIosCut } from "react-icons/io";
import { IoHome } from "react-icons/io5";
import { MdOutlineInventory } from "react-icons/md";

export type MenuItemConfig = {
	name: string;
	labelKey: string;
	url: string;
	icon: IconType;
	resource?: string;
	requiredPermissions?: string[];
	alwaysVisible?: boolean;
};

const menuMapping: MenuItemConfig[] = [
	{
		name: "Home",
		labelKey: "home",
		url: "/home",
		icon: IoHome,
		alwaysVisible: true,
	},
	{
		name: "Sales",
		labelKey: "sales",
		url: "/sales",
		icon: HiShoppingBag,
		resource: "sales",
		requiredPermissions: ["sales:access"],
	},
	{
		name: "Appointments",
		labelKey: "appointments",
		url: "/appointments",
		icon: HiCalendarDays,
		resource: "appointments",
		requiredPermissions: ["appointments:access"],
	},
	{
		name: "Clients",
		labelKey: "clients",
		url: "/clients",
		icon: HiUserGroup,
		resource: "clients",
		requiredPermissions: ["clients:access"],
	},
	{
		name: "Inventory",
		labelKey: "inventory",
		url: "/inventory",
		icon: MdOutlineInventory,
		resource: "inventory",
		requiredPermissions: ["inventory:access"],
	},
	{
		name: "Users",
		labelKey: "users",
		url: "/users",
		icon: HiUsers,
		resource: "users",
		requiredPermissions: ["users:access"],
	},
	{
		name: "Services",
		labelKey: "services",
		url: "/services",
		icon: IoIosCut,
		resource: "services",
		requiredPermissions: ["services:access"],
	},
	{
		name: "Providers",
		labelKey: "providers",
		url: "/providers",
		icon: HiMiniTruck,
		resource: "providers",
		requiredPermissions: ["providers:access"],
	},
	{
		name: "Settings",
		labelKey: "settings",
		url: "/settings",
		icon: HiCog6Tooth,
		resource: "settings",
		requiredPermissions: ["settings:access"],
	},
];

function hasAccessToMenuItem(item: MenuItemConfig, permissions: string[]) {
	if (item.alwaysVisible) {
		return true;
	}

	const permissionSet = new Set(permissions);
	const matchesRequiredPermission =
		item.requiredPermissions?.some((permission) =>
			permissionSet.has(permission),
		) ?? false;

	const matchesResource = item.resource
		? permissions.some((permission) =>
				permission.startsWith(`${item.resource}:`),
			)
		: false;

	return matchesRequiredPermission || matchesResource;
}

export function getMenuItemsByPermissions(permissions: string[] = []) {
	return menuMapping.filter((item) => hasAccessToMenuItem(item, permissions));
}

export function canAccessRoute(pathname: string, permissions: string[] = []) {
	const normalizedPath = pathname.replace(/^\/[a-z]{2}(?=\/|$)/i, "") || "/";

	const matchedItem = menuMapping.find(
		(item) =>
			normalizedPath === item.url || normalizedPath.startsWith(`${item.url}/`),
	);

	if (!matchedItem) {
		return true;
	}

	return hasAccessToMenuItem(matchedItem, permissions);
}

export default menuMapping;
