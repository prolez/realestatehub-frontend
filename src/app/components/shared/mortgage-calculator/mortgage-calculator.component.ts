import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-mortgage-calculator',
  templateUrl: './mortgage-calculator.component.html',
  styleUrls: ['./mortgage-calculator.component.css'],
})
export class MortgageCalculatorComponent implements OnInit {
  public mortgageForm: FormGroup;
  public monthlyPayment = '0';
  public interestRate = 1;
  public period = 15;

  constructor(public fb: FormBuilder) {}

  ngOnInit(): void {
    this.mortgageForm = this.fb.group({
      principalAmount: ['', Validators.required], // Montant total    (€)
      downPayment: ['', Validators.required], // Apport           (€)
    });
  }

  public onMortgageFormSubmit(fg: FormGroup): void {
    if (fg.valid) {
      const principalAmount = fg.get('principalAmount').value;
      const down = fg.get('downPayment').value;
      const interest = this.interestRate;
      const term = this.period;
      this.monthlyPayment = this.calculateMortgage(
        principalAmount,
        down,
        interest / 100 / 12,
        term * 12
      ).toFixed(2);
    }
  }

  public calculateMortgage(
    principalAmount: number,
    downPayment: number,
    interestRate: number,
    period: number
  ): number {
    return (
      ((principalAmount - downPayment) * interestRate) /
      (1 - Math.pow(1 + interestRate, -period))
    );
  }

  public formatLabelRate(value: number) {
    return value + '%';
  }

  public formatLabelPeriod(value: number) {
    return value + ' ans';
  }
}
