// src/__tests__/Login.test.js
import { render, screen, fireEvent } from "@testing-library/react";
import Login from "../components/Formlogin"; // Ajusta al path real

describe("Login Component", () => {
  test("renderiza campos y envía login", () => {
    render(<Login />);
    const emailInput = screen.getByLabelText(/Correo/i);
    const passwordInput = screen.getByLabelText(/Contraseña/i);
    const submitButton = screen.getByRole("button", { name: /Ingresar/i });

    fireEvent.change(emailInput, { target: { value: "juanc.camacaro@gmail.com" } });
    fireEvent.change(passwordInput, { target: { value: "asdf1234a" } });
    fireEvent.click(submitButton);

    // Aquí simulas la función mock de login
    expect(emailInput.value).toBe("juanc.camacaro@gmail.com");
    expect(passwordInput.value).toBe("abacd1234");
  });
});
