import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-quantity-stepper',
  template: `
    <div role="group" [attr.aria-label]="'Quantity of ' + label()">
      <button
        type="button"
        aria-label="Decrease quantity"
        [disabled]="value() <= 1"
        (click)="changed.emit(value() - 1)"
      >
        &minus;
      </button>
      <output>{{ value() }}</output>
      <button
        type="button"
        aria-label="Increase quantity"
        [disabled]="value() >= max()"
        (click)="changed.emit(value() + 1)"
      >
        +
      </button>
    </div>
  `,
  styles: `
    div {
      display: inline-flex;
      align-items: center;
      border: 1px solid #6f8b8f;
      border-radius: 6px;
      background: var(--surface);
    }
    button {
      width: 2.8rem;
      height: 2.8rem;
      border: 0;
      border-radius: 5px;
      background: none;
      font-size: 1.25rem;
      cursor: pointer;
    }
    button:hover:not(:disabled) {
      background: var(--glass);
    }
    button:disabled {
      color: #93a6a8;
      cursor: not-allowed;
    }
    output {
      min-width: 2rem;
      text-align: center;
      font-weight: 650;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class QuantityStepper {
  readonly value = input.required<number>();
  readonly max = input.required<number>();
  readonly label = input.required<string>();
  readonly changed = output<number>();
}
