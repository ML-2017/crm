import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { NzModalRef } from 'ng-zorro-antd';
import { TableBasis } from '../../../table-basis';
import { FlowService } from '../../../../service/flow.service';

@Component({
  selector: 'app-flow-confirm-specify-fhd',
  templateUrl: './specify-fhd.component.html',
})
export class FlowConfirmSpecifyFhdComponent extends TableBasis implements OnInit {
  url: string = '/alias/flow_record/getFhdListById';
  record: any = null;
  params: any = {};

  columns: STColumn[] = [
    { title: '编号', index: 'id', type: 'checkbox' },
    { title: '业务员', index: 'customer_name' },
    { title: '商业公司', index: 'ccusname' },
    { title: '货品名称', index: 'cinvname' },
    { title: '货品规格', index: 'cinvstd' },
    { title: '货品批号', index: 'cbatch' },
    // { title: '小号', index: 's_batch' },
    { title: '货品单位', index: 'cinvm_unit' },
    { title: '数量', index: 'iquantity' },
    { title: '已返回流向', index: 'drug_flow_quantity' },
    { title: '待返回流向', index: 'return_quantity' },
    { title: '发货单号', index: 'cdlcode' },
    { title: '销售申请单', index: 'sale_request_id' },
  ];

  constructor(
    private _modal: NzModalRef,
    private _injector: Injector,
    private _flowService: FlowService) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record) {
      this.params.id = this.record.id;
    }
  }

  save(): void {
    const ids: number[] = this.selectedRows.map(m => m.id);
    this._flowService.changeFhdId(this.record.id, ids).subscribe((res) => {
      if (res.code === 0) {
        this._modal.close(true);
      }
    });
  }

  close() {
    this._modal.destroy();
  }
}
