import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { userConfig } from '../../../../selects/index.select';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { NzModalService } from 'ng-zorro-antd/modal';
import { FlowService } from '../../../../service/flow.service';
@Component({
  selector: 'app-approval-stream-edit',
  templateUrl: './change.component.html',
})
export class ApprovalStreamChangetComponent extends TableBasis implements OnInit {
  url: string = '';
  record: any
  /** 客户选择 */
  userConfig: selectModal = userConfig({
    params: {},
  });
  /** 客户 */
  customer: any;
  searchSchema: SFSchema = {
    properties: {
    }
  };
  checker_id_from: any = null
  checker_id_to: any = null
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: '模块名称', index: 'flow.name' },
    { title: '单号', index: 'model_id' },
    { title: '状态', index: 'process.name' },
    { title: '接收时间', index: 'created_at' },
    { title: '操作者', index: 'data.checker.name' },
  ];

  constructor(
    private _injector: Injector,
    private _modal: NzModalService,
    private _flowService: FlowService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }


  search(): void {
    this.url = `/flow/record/list?checker_id=${this.checker_id_from}&status=0`
  }

  execute(): void {
    let ids: number[] = this.getRowCheckIds();
    let params = {
      checker_id_from: this.checker_id_from,
      checker_id_to: this.checker_id_to,
      flow_record_ids: ids,
    }
    this._flowService.changeChecker(params).subscribe(res => {
      if (res.code === 0) {
        // 通知主列表更新
        this.dataSend.notify('execute');
        this._modal.closeAll();
      }
    });

  }
}
