import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IgxButtonDirective, IgxRippleDirective } from '@infragistics/igniteui-angular/directives';
import { IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent, IgxButtonDirective, IgxRippleDirective],
})
export class Home {
  protected readonly localData = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    name: `Item ${i}`,
    location: `Location ${i % 2}`,
  }));

  protected onClick(grid: IgxGridComponent) {
    const transactions = grid.transactions.getAggregatedChanges(false);
    console.log(transactions);
  }
}
