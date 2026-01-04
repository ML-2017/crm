import { Component, Injector } from '@angular/core';
import { of } from 'rxjs';
import { NzDrawerRef } from 'ng-zorro-antd';
import { SFUISchema, SFSchemaEnumType } from '@delon/form';
import { AdvancedSearchComponent } from '../../../../shared/components/advanced-search/advanced-search.component';
import { ufCustomerConfig, companyConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-obtain-zjyeb-advanced-query',
  templateUrl: './advanced-query.component.html',
})
export class ObtainZjyebAdvancedQueryComponent extends AdvancedSearchComponent {
  i: any = {};
  /** 月份 */
  month: SFSchemaEnumType[] = [
    { label: '一月', value: 1 },
    { label: '二月', value: 2 },
    { label: '三月', value: 3 },
    { label: '四月', value: 4 },
    { label: '五月', value: 5 },
    { label: '六月', value: 6 },
    { label: '七月', value: 7 },
    { label: '八月', value: 8 },
    { label: '九月', value: 9 },
    { label: '十月', value: 10 },
    { label: '十一月', value: 11 },
    { label: '十二月', value: 12 },
  ];

  constructor(
    private _injector: Injector,
    private _drawerRef?: NzDrawerRef) {
    super(_injector);
    this._drawer = this._drawerRef;
    this.i.operator = this._cacheService.getNone('operator_zjyeb');
    this.i.company = this._cacheService.getNone('company_zjyeb');
    this.i.sys_company_id = this._cacheService.getNone('sys_company_zjyeb');
    this.search_ui.$company_id.config.params.sys_company_id = this._cacheService.getNone('sys_company_zjyeb') ? this._cacheService.getNone('sys_company_zjyeb') : 1;
  }

  search_ui: SFUISchema = {
    $month: {
      widget: 'select',
      placeholder: '请选择开始月份',
      allowClear: true,
      asyncData: () => {
        return of(this.month);
      }
    },
    $sys_company_id: {
      widget: 'select',
      placeholder: '选择所属公司',
      change: (value) => {
        this.ui.$company_id.config.params.sys_company_id = value;
        this._cacheService.set('sys_company_zjyeb', value);
      },
    },
    $operator_id: {
      widget: 'select-modal',
      config: ufCustomerConfig({
        attr: 'operator',
        params: () => { },
      }),
      change: (item) => {
        this._cacheService.set('operator_zjyeb', item[0]);
      },
    },
    $company_id: {
      widget: 'select-modal',
      config: companyConfig({
        attr: 'company',
        params: { disabled: 1, sys_company_id: 1 },
      }),
      change: (item) => {
        this._cacheService.set('company_zjyeb', item[0]);
      },
    },
  };

  search(value: any) {
    this._drawer.close(value);
  }

  onchange(value): void { }

  setUI(): void {
    this.ui = Object.assign({}, this.search_ui, this.default_ui);
  }

  /** 重置搜索表单 */
  reset() {
    this.sf.formData = null;
    this.sf.reset();
    this._cacheService.remove(this.searchRecallKey);
    this._cacheService.remove('operator_zjyeb');
    this._cacheService.remove('company_zjyeb');
    this._cacheService.remove('sys_company_zjyeb');
  }
}
