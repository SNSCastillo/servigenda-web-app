export default async function SecureLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return <section className="flex w-full flex-1 flex-col">{children}</section>;
}
