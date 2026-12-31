import { Component, computed, input } from '@angular/core';
import { BottleShape } from '../core/product';

const SHAPES: Record<
  BottleShape,
  {
    body: string;
    cap: [number, number, number, number] | null;
    label: [number, number, number, number];
  }
> = {
  tall: {
    body: 'M48 12h24v52c0 14 18 18 18 40v124q0 8-8 8H38q-8 0-8-8V104c0-22 18-26 18-40z',
    cap: [45, 4, 30, 20],
    label: [30, 126, 60, 68],
  },
  squat: {
    body: 'M50 58h20v34c0 10 28 10 28 30v106q0 8-8 8H30q-8 0-8-8V122c0-20 28-20 28-30z',
    cap: [46, 46, 28, 22],
    label: [22, 140, 76, 62],
  },
  wine: {
    body: 'M51 8h18v70c0 18 17 22 17 46v104q0 8-8 8H42q-8 0-8-8V124c0-24 17-28 17-46z',
    cap: [50, 5, 20, 36],
    label: [34, 140, 52, 64],
  },
  can: {
    body: 'M34 106h52l6 10v110l-6 10H34l-6-10V116z',
    cap: null,
    label: [28, 132, 64, 78],
  },
};

@Component({
  selector: 'app-bottle',
  template: `
    <svg viewBox="0 0 120 236" preserveAspectRatio="xMidYMax" aria-hidden="true">
      <path [attr.d]="parts().body" [attr.fill]="colour()" />
      @if (parts().cap; as cap) {
        <rect
          [attr.x]="cap[0]"
          [attr.y]="cap[1]"
          [attr.width]="cap[2]"
          [attr.height]="cap[3]"
          rx="2"
          fill="#0b2b33"
        />
      }
      @let label = parts().label;
      <rect
        [attr.x]="label[0]"
        [attr.y]="label[1]"
        [attr.width]="label[2]"
        [attr.height]="label[3]"
        fill="#f7f3e3"
      />
      <circle cx="60" [attr.cy]="label[1] + 24" r="12" [attr.fill]="colour()" />
      <path
        [attr.d]="'M44 ' + (label[1] + 46) + 'h32M50 ' + (label[1] + 53) + 'h20'"
        stroke="#0b2b33"
        stroke-width="2.5"
      />
    </svg>
  `,
  styles: `
    :host {
      display: block;
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
  `,
})
export class Bottle {
  readonly shape = input.required<BottleShape>();
  readonly colour = input.required<string>();
  protected readonly parts = computed(() => SHAPES[this.shape()]);
}
