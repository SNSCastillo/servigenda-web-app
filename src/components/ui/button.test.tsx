import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "./button";

describe("Button", () => {
	it("renderiza el texto correctamente", () => {
		render(<Button>Click aquí</Button>);
		expect(screen.getByText("Click aquí")).toBeInTheDocument();
	});

	it("aplica la variante primary por defecto", () => {
		render(<Button>Botón</Button>);
		const button = screen.getByRole("button");
		expect(button).toHaveClass("bg-primary");
	});

	it("aplica la variante secondary correctamente", () => {
		render(<Button variant="secondary">Botón</Button>);
		const button = screen.getByRole("button");
		expect(button).toHaveClass("bg-secondary");
	});

	it("deshabilita el botón cuando disabled es true", () => {
		render(<Button disabled>Botón</Button>);
		const button = screen.getByRole("button");
		expect(button).toBeDisabled();
		expect(button).toHaveAttribute("aria-disabled", "true");
	});

	it("usa aria-label personalizado cuando se proporciona", () => {
		render(<Button aria-label="Enviar formulario">Enviar</Button>);
		const button = screen.getByRole("button");
		expect(button).toHaveAttribute("aria-label", "Enviar formulario");
	});

	it("genera aria-label automático del children cuando es string", () => {
		render(<Button>Guardar cambios</Button>);
		const button = screen.getByRole("button");
		expect(button).toHaveAttribute("aria-label", "Guardar cambios");
	});

	it("usa aria-label por defecto para botón submit", () => {
		render(<Button type="submit">Enviar</Button>);
		const button = screen.getByRole("button");
		expect(button).toHaveAttribute("aria-label", "Submit form");
		expect(button).toHaveAttribute("type", "submit");
	});

	it("usa aria-label por defecto para botón close", () => {
		render(<Button icon_close>X</Button>);
		const button = screen.getByRole("button");
		expect(button).toHaveAttribute("aria-label", "Close");
	});

	it("aplica clases adicionales correctamente", () => {
		render(<Button className="custom-class">Botón</Button>);
		const button = screen.getByRole("button");
		expect(button).toHaveClass("custom-class");
	});
});
