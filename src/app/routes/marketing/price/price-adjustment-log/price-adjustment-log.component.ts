import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { MarketingPriceScopeDataComponent } from '../scope-data/scope-data.component';

@Component({
  selector: 'app-marketing-price-adjustment-log',
  templateUrl: './price-adjustment-log.component.html',
  styleUrls: ['../price-view.less'],
})
export class MarketingPriceAdjustmentLogComponent extends TableBasis implements OnInit {
  url: string = '/price/adjust/log/list';
  record: any
  searchSchema: SFSchema = {
    properties: {
    }
  };
  /** 请求参数配置 */
  params: any = {
    dept_name: '',
    goods_id: '',
    goods_name: '',
    goods_type: '',
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '调价日期', index: 'created_at' },
    { title: '调价人', index: 'creator', render: 'creator' },
    { title: '部门信息', index: 'dept', render: 'dept' },
    { title: '货品名称', index: 'dept_goods.goods.name', render: 'dept_goods' },
    { title: '货品规格', index: 'dept_goods.goods.type' },
    { title: '所属公司', index: 'dept_goods.goods.sys_company_name' },
    {
      title: '调价模式', index: 'type_text',
    },
    { title: '调价值(±元)', index: 'money' },
    { title: '备注', index: 'memo' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      buttons: [
        {
          text: '查看数据范围',
          click: (record) => {
            this.modal.create(MarketingPriceScopeDataComponent, { record, i: { id: 0 } }, { size: 1200 }).subscribe(() => this.reload());
          }
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  searchFrom() {
    this.params.pi = 1
    this.listQueryParams = Object.assign({}, this.listQueryParams, this.params);
    this.reload()
  }
  searchReset() {
    this.params.dept_name = ""
    this.params.goods_id = ""
    this.params.goods_name = ""
    this.params.goods_type = ""
    this.params.pi = 1
    this.listQueryParams = this.params
    this.reload()
  }

}
