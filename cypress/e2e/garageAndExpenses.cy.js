import GaragePage from "./garageExpensesPage/garagePage";
import ExpensesPage from "./garageExpensesPage/expensesPage";

describe("Garage and Expenses tests", () => {
  let carId;

  beforeEach(() => {
    cy.visit("/", {
      auth: {
        username: "guest",
        password: "welcome2qauto",
      },
    });
    cy.contains(
      "button.btn.btn-outline-white.header_signin",
      "Sign In",
    ).click();
    cy.get("#signinEmail").type("rodrigasGomes@gmail.com");
    cy.get("#signinPassword").type("Mypassword1234");

    cy.get(".modal-footer > button.btn.btn-primary").click();

    cy.url().should("include", "/panel/garage");
  });

  afterEach(() => {
    if (carId) {
      cy.request("DELETE", `/api/cars/${carId}`);
      carId = null;
    }
  });
  it("Should add a new car and add fuel expenses", () => {
    const brand = "Porsche";
    const model = "911";
    const mileage = "35";

    const date = "21.12.2026";
    const expensesMileage = "40";
    const litre = "5";
    const cost = "350";

    cy.intercept("POST", "**/api/cars").as("createCar");

    GaragePage.addCar(brand, model, mileage);

    cy.wait("@createCar").then(({ response }) => {
      expect(response.statusCode).to.eq(201);
      expect(response.body.data.id).to.exist;

      carId = response.body.data.id;

      ExpensesPage.addExpense(carId, date, expensesMileage, litre, cost);
      cy.wait(1000);
      ExpensesPage.clickAddExButton();
    });
  });
});
