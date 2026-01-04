import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { first, uniqBy } from 'lodash';
import { CustomerManagementService } from '../../../../service/customer-management.service';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { ufCustomerConfig } from '../../../../selects/index.select';
import { ACLService } from '@delon/acl';
import { CustomerSalesmanForm } from '../../../../interface/from.interface';

interface Column {
  title: string;
  index: string;
}

@Component({
  selector: 'app-customer-bind-company',
  templateUrl: './bind-company.component.html',
  styles: [`
    .btn-group {padding: 15px}
  `]
})
export class CustomerBindCompanyComponent implements OnInit {
  // 主数据
  record: any = {};
  // 业务员配置
  ufCustomerConfig: selectModal = ufCustomerConfig({});
  // 表格列配置
  columns: Column[] = [
    { title: 'ERP业务员编码', index: '' },
    { title: 'ERP业务员', index: '' },
    { title: '所属公司', index: '' },
    { title: '业务员省份', index: '' },
    { title: '转正', index: '' },
  ];
  // 数据ID
  idx = 0;
  // 数据
  data: any[] = [];
  // 全选状态
  isAllDisplayDataChecked = false;
  // 半选状态
  isIndeterminate = false;


  constructor(
    private _aclService: ACLService,
    private _injector: Injector,
    private nzmodal: NzModalRef,
    private _customerManage: CustomerManagementService
  ) {}

  ngOnInit(): void {
    // 初始化已绑定数据
    this.data = this.record.salesmans.map((m) => {
      m.rowno = ++this.idx;
      m.disabled = m.formal === 1;
      return m;
    });
  }

  /** 全选 */
  checkAll(isCheck: boolean): void {
    this.data.filter(v => !v.disabled || this.authFormat).forEach(m => {
      m.isChecked = isCheck;
    });
  }

  /** 刷新状态 */
  singleCheck(): void {
    this.isAllDisplayDataChecked = this.data.every(e => e.isChecked) && !!this.data.length;
    this.isIndeterminate = this.data.some(m => m.isChecked) && !this.isAllDisplayDataChecked && !!this.data.length;
  }

  /**
   * 删除行
   * @param {any[]} items
   */
   removeRow(items: any[]): void {
     const rowno = items.map(m => m.rowno);
     this.data = this.data.filter(v => !rowno.includes(v.rowno));
     this.singleCheck();
   }

  /**
   * 新增
   */
  create(): void {
    this.data = [...this.data, {
      rowno: ++this.idx,
      formal: 1
    }];
  }

  /**
   * 业务员选择回调
   * @param {any} items 当前选择的值
   * @param {any} data 数据
   */
   ufCustomerChange(items: any[], data: any, i: number): void {
    data[i].uf = first(items);
    this.data[i] = data[i];
   }

  /** 获取已选项 */
  get checkedAttr(): any[] {
    return this.data.filter(v => v.isChecked);
  }

  /** 是否有重复 */
  get hasDuplicates(): boolean {
    const filterEmpty = this.data.filter(v => v.uf);
    return uniqBy(filterEmpty, (o) => o.uf.sys_company.id || o.uf.id).length !== filterEmpty.length;
  }

  /** 是否可以提交 */
  get isCheckForm(): boolean {
    return this.hasDuplicates || this.data.some(m => !m.uf);
  }

  /** 是否有权限修改已转证的 */
  get authFormat(): boolean {
    return this._aclService.can(560);
  }

  /**
   * 提交
   * @param {CustomerSalesmanForm} value
   */
  save(value: any[]): void {
    const params: CustomerSalesmanForm = {
      customer_id: this.record.id,
      salesmans: value.map((m) => {
        return {
          id: m.uf ? m.id : null,
          customer_sync_id: m.uf && m.uf.id,
          formal: !!m.formal,
        };
      }),
    };
    this._customerManage.salesmanSave(params).subscribe((res) => {
      if (res.code === 0) {
        this.nzmodal.close(true);
      }
    });
  }

  close(): void {
    this.nzmodal.destroy();
  }
}
