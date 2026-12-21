class ExpensesPage {
  get addButton() {
    return cy
      .get("button.car_add-expense.btn.btn-success")
      .contains("Add fuel expense");
  }

  get vehicleDropdown() {
    return cy.get("#addExpenseCar");
  }

  get reportDataInput() {
    return cy.get("#addExpenseDate");
  }
  /*get calendarButton() {
    return this.reportDate.parent().find("button.date-picker-toggle");
  }*/

  get mileageInput() {
    return cy.get("#addExpenseMileage");
  }

  get numberOfLiters() {
    return cy.get("#addExpenseLiters");
  }

  get totalCost() {
    return cy.get("#addExpenseTotalCost");
  }

  get addExButton() {
    return cy.get(".modal-footer").contains("Add");
  }
  clickAddExButton() {
    this.addExButton.should("be.enabled").click();
    return this;
  }
  /*addExpense(carId, data, expensesMileage, litre, cost) {
    this.addButton.click();

    this.vehicleDropdown.then(($select) => {
      const options = [...$select[0].options].map((option) => ({
        value: option.value,
        text: option.text,
      }));


      const carExists = options.some(
        (option) => option.value === String(carId),
      );

      expect(carExists).to.be.true;*/

  addExpense(carId, data, expensesMileage, litre, cost) {
    cy.intercept("GET", "**/api/cars").as("getCars");

    this.addButton.click();

    cy.wait("@getCars");

    this.vehicleDropdown.select(`0: ${carId}`).blur();
    this.reportDataInput.clear().type(data).blur();
    this.mileageInput.clear().type(expensesMileage);
    this.numberOfLiters.clear().type(litre);
    this.totalCost.clear().type(cost);

    return this;
  }

  open() {
    cy.visit("/panel/expenses", {
      failOnStatusCode: false,
      auth: {
        username: "guest",
        password: "welcome2qauto",
      },
    });
    return this;
  }
}

export default new ExpensesPage();
