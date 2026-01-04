import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef } from 'ng-zorro-antd';

@Component({
  selector: 'app-obtain-quota-book-detail',
  templateUrl: './detail.component.html',
})
export class ObtainQuotaBookDetailComponent extends TableBasis implements OnInit {
  url: string = '';
  record: any
  searchSchema: SFSchema = {
    properties: {
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '来源', index: 'source_type_name' },
    { title: '来源单号', index: 'source_id', render: 'source_id' },
    { title: '金额', index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '日期', index: 'date' },
    { title: '创建人', index: 'updater.name', render: 'updater' },
    { title: '创建日期', index: 'created_at' },
  ];

  constructor(private _injector: Injector,
    private nzmodal: NzModalRef
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    this.url = `/jz/quota-book-dtl/list?quota_book_id=${this.record.id}`
   }
  // 1-借支额度申请模块 2-销售申请模块 3-货款核销模块
  handleId(type, id): void {
    const routeConfig = {
      1: ['/obtain/quota', 'id'],
      2: ['/marketing/salereq', 'id'],
      3: ['/recognition/hkhx', 'id']
    };
    const [route, param] = routeConfig[type];
    this.router.navigate([route], { queryParams: { [param]: id } });
    this.nzmodal.destroy();
  }

}
