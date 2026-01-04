export default async function SecureLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div>
			<nav>Barra segura</nav>
			<main>{children}</main>
		</div>
	);
}
