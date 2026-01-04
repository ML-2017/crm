import { Component, Injector, Input, OnInit, SimpleChanges } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from 'app/routes/table-basis';

@Component({
  selector: 'app-marketing-saleagreement-quarter-progress',
  templateUrl: './quarter-progress.component.html',
})
export class MarketingSaleagreementQuarterProgressComponent extends TableBasis implements OnInit {

  @Input() data:any[] = [];
  @Input() columns: STColumn[] = [];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit() {}
}
