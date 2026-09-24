import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";

describe("Button", () => {
	it("renderiza el texto y es interactivo", () => {
		const onClick = vi.fn();
		render(<Button onClick={onClick}>Guardar</Button>);

		const button = screen.getByRole("button", { name: "Guardar" });
		fireEvent.click(button);
		expect(button).toBeInTheDocument();
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	it("aplica la variante y estado disabled correctamente", () => {
		render(
			<Button variant="secondary" disabled>
				Cancelar
			</Button>,
		);

		const button = screen.getByRole("button", { name: "Cancelar" });
		expect(button).toBeDisabled();
		expect(button).toHaveAttribute("aria-disabled", "true");
		expect(button).toHaveClass("bg-secondary");
	});
});
