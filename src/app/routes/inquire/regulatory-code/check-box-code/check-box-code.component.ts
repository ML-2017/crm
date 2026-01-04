import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-check-box-code',
  templateUrl: './check-box-code.component.html',
})
export class CheckBoxCodeComponent extends TableBasis implements OnInit {
  record: any = {};
  i: any;
  quotaDtl: any
  searchSchema: SFSchema = {
    properties: {
    }
  };

  columns: STColumn[] = [
    { title: '箱码', index: 'case_code' },
    { title: '盒码', index: 'box_code' },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {
    this.quotaDtl = `/drug_supervision_code/trac/box-code-list?sale_request_dtl_id=${this.record.sale_request_dtl_id}&batch_id=${this.record.id}`;
  }
}
