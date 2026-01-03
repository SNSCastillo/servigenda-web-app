export type LoginSuccess = {
	status: 200;
	request: unknown;
	data: {
		access_token: string;
		refresh_token: string;
		// Si más adelante agregamos más campos que devuelva el backend en éxito, Ejemplo:
		// user: {
		// 	id: string;
	};
};

export type LoginError = {
	status: number; // diferente de 200
	request: unknown;
	data: {
		message: string;
		// Si más adelante agregamos más campos que devuelva el backend en error, Ejemplo:
		// code?: string;
		// errors?: string[];
	};
};

export type LoginResponse = LoginSuccess | LoginError;

export type AlertType = "success" | "error" | "info" | "warning";

export type TypeButton = "button" | "submit" | "reset";

export type typeColorIcon = "blue" | "red" | "green" | "yellow" | "gray";

export type FlatTextVariant =
	| "heading.h1"
	| "heading.h2"
	| "heading.h3"
	| "heading.h4"
	| "body.large"
	| "body.medium"
	| "body.small"
	| "accent.primary"
	| "accent.secondary";
