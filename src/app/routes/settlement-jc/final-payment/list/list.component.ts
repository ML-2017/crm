import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { UFService } from '../../../../service/uf.service';
import { ObtainService } from '../../../../service/obtain.service';
import { NzMessageService } from 'ng-zorro-antd';
import {
  transformSTColumnFilterMenu,
} from '../../../../utils/utils-function';
import { SettlementApplyJcFinalPaymentDetailComponent } from '../detail/detail.component';


@Component({
  selector: 'app-settlement-jc-final-payment',
  templateUrl: './list.component.html',
})
export class SettlementApplyJcfFinalPaymentListComponent extends TableBasis implements OnInit {
  url: string = '/centralized_procurement/settlement/rest/list';
  exportUrl: string = '/centralized_procurement/settlement/rest/export';
  searchSchema: SFSchema = {
    properties: {},
  };
  /**部门数据 */
  dept_data: any = this.cacheService.getNone('dept');
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left' },
    {
      title: '所属公司',
      index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('companies'),
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    { title: '部门', index: 'dept.name', renderTitle: 'dept', render: 'dept' },
    { title: '推广人', index: 'promoter.name', render: 'promoter' },
    { title: '剩余尾款', index: 'amount' },
    { title: '创建时间', index: 'created_at' },
    { title: '更新时间', index: 'updated_at' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      className: 'operate text-nowrap',
      buttons: [
        {
          text: '明细',
          // iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(SettlementApplyJcFinalPaymentDetailComponent, { record }, { size: 1000 }).subscribe(() => this.reload());
          }
        }
      ],
    },
  ];

  constructor(
    private _ufService: UFService,
    private _injector: Injector,
    private _obtainService: ObtainService,
    public msg: NzMessageService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {

  }
}
