import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
	it("renderiza el texto correctamente", () => {
		render(<Button>Click aquí</Button>);
		expect(screen.getByText("Click aquí")).toBeInTheDocument();
	});
});
