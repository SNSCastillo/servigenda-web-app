export type AuthUser = {
	id: string;
	email: string;
	username: string;
	isVerified: boolean;
	avatar: string;
	roles?: Array<{ id: string; level: number; name: string; isActive: boolean }>;
};

export interface LoginSuccess {
	success: boolean;
	data: {
		user: AuthUser;
	};
}

export interface LoginError {
	success: boolean;
	error: string;
}

export type DataReturn = LoginSuccess | LoginError;

export type Order = "ASC" | "DESC";

export type AlertType = "success" | "error" | "info" | "warning" | "ninguno";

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
