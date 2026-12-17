import { Component, OnInit, ViewChild } from '@angular/core';
import { IgxGridComponent, IgxGridCommonModule } from 'igniteui-angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'igx-grid-transaction';
  localData: any = [];

  ngOnInit() {
    for (let i = 0; i < 50; i++) {
      this.localData.push({ id: i, name: `Item ${i}`, location: `Location ${i % 2}` });
    }
  }

  onClick(grid: IgxGridComponent) {
    const transactions = grid.transactions.getAggregatedChanges(false);
    console.log(transactions);
  }
}
