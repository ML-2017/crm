import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema, SFUISchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { UFService } from '../../../../service/uf.service';
import { goodsDataConfig } from '../../../../selects/index.select';
import { filterStockSysCompany } from '../../../../utils/utils';

@Component({
  selector: 'app-obtain-standing-stock-list',
  templateUrl: './list.component.html',
})
export class ObtainStandingStockListComponent extends TableBasis implements OnInit {
  url: string = '/goods/stock/list?is_show_all=1';
  exportUrl: string = '/goods/stock/export';
  params = {
    sys_company_id: this.userBindSysCompany[0].id
  };

  searchSchema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        default: this.userBindSysCompany[0].id,
        enum: filterStockSysCompany(this.cacheService.getNone('companies')),
        ui: {
          placeholder: '请选择所属公司',
          widget: 'select',
          allowClear: true,
        }
      },
      storehouse_name: {
        type: 'string',
        title: '仓库名称',
        ui: {
          placeholder: '请输入仓库名称',
        }
      },
      kynum: {
        type: 'string',
        title: '可用量大于',
        ui: {
          placeholder: '请输入可用量大于',
        }
      },
      xcnum: {
        type: 'string',
        title: '现存量大于',
        ui: {
          placeholder: '请输入现存量大于',
        }
      },
      'goods_ids[]': {
        type: 'string',
        title: '存货编码',
        ui: {
          widget: 'select-modal',
          placeholder: '请选择存货编码',
          config: goodsDataConfig({ params: { disabled: 0 }, attr: 'goods' }, 'checkbox'),
        }
      },
    }
  };

  columns: STColumn[] = [
    { title: '序号', type: 'no' },
    { title: '所属公司', index: 'organize.name' },
    { title: '仓库编码', index: 'stocode' },
    { title: '仓库名称', index: 'stoname' },
    { title: '存货编码', index: 'materialcode' },
    { title: '存货名称', index: 'materialname' },
    { title: '规格型号', index: 'materialspec' },
    { title: '批号', index: 'vbatchcode' },
    { title: '拼箱标识', index: 'vfree5' },
    { title: '备注', index: 'vdef2' },
    { title: '生产日期', index: 'dproducedate', render: 'dproducedate' },
    { title: '失效日期', index: 'dvalidate', render: 'dvalidate' },
    { title: '现存量数量', index: 'onhandnum', key: 'onhandnum', statistical: { type: 'sum', currency: false } },
    { title: '可用量数量', index: 'atpnum', key: 'atpnum', statistical: { type: 'sum', currency: false } },
  ];

  constructor(
    private _ufService: UFService,
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {
    // this.searchSchema.properties.sys_company_id.default = this.userBindSysCompany[0].id
    this.ISConfig.placeholder = '请输入存货名称';
    this.ISConfig.searchField = 'goods_name';
    this.STConfig.page.show = false;
    this.STConfig.ps = 1000;
  }

  /**
 * 查看
 * @param {any} data 行数据
 */
  viewPage(data): void {
    this.router.navigate(['/obtain/hkdlb', data.id], { queryParams: this.exportParams });
  }
  /**
* 销售申请
* @param {any} data 行数据
*/
  viewSaleRequest(data): void {
    this.router.navigate(['/marketing/salereq', data.sale_request_id], { queryParams: this.exportParams });
  }

}
