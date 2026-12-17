import { Component, OnInit } from '@angular/core';
import { IgxSummaryOperand, IgxSummaryResult, IgxNumberSummaryOperand } from 'igniteui-angular';

class SumSummary extends IgxSummaryOperand {

  constructor() {
      super();
  }

  public operate(data?: any[]): IgxSummaryResult[] {
      const result = [];
      result.push({
          key: "sum",
          label: "Sum",
          summaryResult: IgxNumberSummaryOperand.sum(data)
      });
      return result;
  }
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'kb3676-app1';

  public data: any[];
  public sumSummary = SumSummary;

  constructor(){}

  ngOnInit(): void {
    this.data = [
      { ID: 0, ProductName: "Apple", StockAmount: 20 },
      { ID: 1, ProductName: "Orange", StockAmount: 29 },
      { ID: 2, ProductName: "Pineapple", StockAmount: 24 },
      { ID: 3, ProductName: "Strawberry", StockAmount: 21 },
    ];
  }

}
