import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { PromoterManagementService } from '../../../../service/promoter-management.service';
import { deepGet } from '@delon/util';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { SettlementRestQueryRestComponent } from '../query-rest/query-rest.component';

@Component({
  selector: 'app-settlement-rest-list',
  templateUrl: './list.component.html',
})
export class SettlementRestListComponent extends TableBasis implements OnInit {
  url: string = '/settlement/rest/list';
  /** 推广人资料 */
  promoterData: any;
  /** 获取深层对象属性 */
  deepGet: Function = deepGet;
  /**部门数据 */
  dept_data: any = this.cacheService.getNone('dept');
  searchSchema: SFSchema = {
    properties: {
      promoter_id: {
        type: 'string',
        title: '推广人ID',
        ui: {
          placeholder: '请输入推广人ID',
        }
      },
      promoter_name: {
        type: 'string',
        title: '推广人姓名',
        ui: { placeholder: '请输入推广人姓名' },
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', width: '80px' },
    {
      title: '所属公司', width: '100px', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '部门', index: 'dept.name', renderTitle: 'dept', render: 'dept' },
    { title: '推广人', index: 'promoter_name', render: 'promoter' },
    { title: '剩余尾款', index: 'amount' },
    { title: '创建时间', type: 'date', index: 'created_at' },
    { title: '更新时间', type: 'date', index: 'updated_at' },
    {
      title: '操作',
      width: 100,
      className: 'text-center',
      fixed: 'right',
      buttons: [
        {
          text: '查询尾款记录',
          click: (record) => {
            this.modal.create(SettlementRestQueryRestComponent, { record }, { size: 1100 }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  /** 推广人栏目配置 */
  promoterColumn: any[] = [
    { title: 'ID', sort: { default: 'descend' }, index: 'id' },
    { title: '姓名', index: 'name' },
    { title: '省份', index: 'province.name' },
    { title: '联系电话', index: 'mobile' },
  ];

  constructor(
    private _injector: Injector,
    private _promoter: PromoterManagementService,) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (Object.keys(params).length != 0) {
        this.listQueryParams = params;
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });
  }

  ngOnInit(): void { }

  /**
   * 合并记录
   * @param {boolean} value 当前切换状态(可见|隐藏)
   * @param {number} id
   */
  promoterInfo(value, id: number): void {
    if (value) {
      this._promoter.view(id).subscribe((res) => {
        if (res.code === 0) {
          this.promoterData = res.data;
        } else if (res.code === 1) {
          this.promoterData = 1;
        }
      });
    } else {
      this.promoterData = null;
    }
  }

  /** 导出 */
  export(): void { }

}
