import { Component, Injector } from '@angular/core';
import { of } from 'rxjs';
import { NzDrawerRef } from 'ng-zorro-antd';
import { SFUISchema, SFSchemaEnumType } from '@delon/form';
import { AdvancedSearchComponent } from '../../../../shared/components/advanced-search/advanced-search.component';
import { payerListConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-report-zjyeb-advanced-query',
  templateUrl: './advanced-query.component.html',
})
export class ReportZjyebAdvancedQueryComponent extends AdvancedSearchComponent {
  i: any = {};
  /** 月份 */
  constructor(
    private _injector: Injector,
    private _drawerRef?: NzDrawerRef) {
    super(_injector);
    this._drawer = this._drawerRef;
    this.i.payer = this._cacheService.getNone('payer_sgzjyeb');
    this.i.sys_company_id = this._cacheService.getNone('sys_company_sgzjyeb');
    this.search_ui.$payer_id.config.params.sys_company_id = this._cacheService.getNone('sys_company_sgzjyeb') ? this._cacheService.getNone('sys_company_sgzjyeb') : 1;
  }

  search_ui: SFUISchema = {
    $sys_company_id: {
      widget: 'select',
      placeholder: '选择所属公司',
      change: (value) => {
        this._cacheService.set('sys_company_sgzjyeb', value);
        this.ui.$payer_id.config.params.sys_company_id = value;
        if (this.sf.getValue('/payer_id')) {
          this.sf.setValue('/payer_id', null);
          this._cacheService.remove('payer_sgzjyeb');
        }
      },
    },
    $payer_id: {
      widget: 'select-modal',
      config: payerListConfig({
        attr: 'payer',
        params: { sys_company_id: 1 },
      }),
      change: (item) => {
        this._cacheService.set('payer_sgzjyeb', item[0]);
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
    this._cacheService.remove('payer_sgzjyeb');
    this._cacheService.remove('sys_company_sgzjyeb');
  }
}
