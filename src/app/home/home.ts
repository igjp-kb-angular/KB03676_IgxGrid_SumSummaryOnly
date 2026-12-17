import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IgxNumberSummaryOperand, IgxSummaryOperand, IgxSummaryResult } from '@infragistics/igniteui-angular/core';
import { IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IGX_GRID_DIRECTIVES } from '@infragistics/igniteui-angular/grids/grid';

class SumSummary extends IgxSummaryOperand {
  public override operate(data?: any[]): IgxSummaryResult[] {
    const result: IgxSummaryResult[] = [];
    result.push({
      key: 'sum',
      label: 'Sum',
      summaryResult: IgxNumberSummaryOperand.sum(data ?? []),
    });
    return result;
  }
}

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IGX_GRID_DIRECTIVES, IgxColumnComponent],
})
export class Home {
  protected readonly sumSummary = SumSummary;

  protected readonly data = signal([
    { ID: 0, ProductName: 'Apple', StockAmount: 20 },
    { ID: 1, ProductName: 'Orange', StockAmount: 29 },
    { ID: 2, ProductName: 'Pineapple', StockAmount: 24 },
    { ID: 3, ProductName: 'Strawberry', StockAmount: 21 },
  ]);
}
