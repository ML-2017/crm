import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzMessageService } from 'ng-zorro-antd';
import { MarketingBorrowingAgreementAdjustmentComponent } from '../adjustment/adjustment.component';
import { MarketingBorrowingAgreementEditComponent } from '../edit/edit.component';
import { SaleagreementService } from '../../../../service/saleagreement.service';
import { filterSysCompany } from '../../../../utils/utils';
import { format, isBefore } from 'date-fns';
import { first } from 'lodash';
import { MarketingSaleagreementDeliveryDetailComponent } from '../../saleagreement/delivery-detail/delivery-detail.component';
@Component({
  selector: 'app-marketing-borrowing-agreement',
  templateUrl: './list.component.html',
})
export class MarketingBorrowingAgreementComponent extends TableBasis implements OnInit {
  url: string = '/agreement/loan/list';
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: {
          placeholder: '请输入ID',
        },
      },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: filterSysCompany(this.cacheService.getNone('companies')),
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择所属公司',
        },
      },
      dept_name: {
        type: 'string',
        title: '部门名称',
        ui: {
          placeholder: '请输入部门名称',
        },
      },
      customer_name: {
        type: 'string',
        title: '客户名称',
        ui: {
          placeholder: '请输入客户名称',
        },
      },
      company_name: {
        type: 'string',
        title: '配送公司',
        ui: {
          placeholder: '请输入配送公司',
        },
      },
      goods_id: {
        type: 'string',
        title: '货品ID',
        ui: {
          placeholder: '请输入货品ID',
        },
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: {
          placeholder: '请输入货品名称',
        },
      },
      goods_type: {
        type: 'string',
        title: '货品规格',
        ui: {
          placeholder: '请输入货品规格',
        },
      },
      return_status: {
        type: 'string',
        title: '归还状态',
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择归还状态'
        },
        enum: [
          { label: '已归还', value: 1 },
          { label: '未归还', value: 0 },
        ],
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    { title: '所属公司', index: 'sys_company.name' },
    { title: '区域经理', render: 'creator' },
    { title: '部门名称', render: 'dept' },
    { title: '客户名称', render: 'customer' },
    { title: '配送公司', render: 'company' },
    { title: '货品', render: 'goods' },
    { title: '规格', index: 'goods.type' },
    { title: '单位', index: 'goods.unit' },
    { title: '借支日期', index: 'created_at' },
    { title: '预计归还日期', index: 'expect_return_date', render: 'expect_return_date' },
    { title: '归还状态', index: 'return_status', type: 'yn', yn: { truth: 1 } },
    { title: '协议ID', render: 'agreement_id' },
    { title: '归还日期', index: 'return_date', },
    { title: '最后更新人', render: 'updater' },
    {
      title: '操作',
      fixed: 'right',
      className: 'text-center text-nowrap',
      width: '0px',
      buttons: [
        {
          iif: (item) => item._auth.return,
          text: '归还',
          click: (record) => {
            record.loan_agreement_ids = [record.id]
            record.maxTimes = record.times
            this.modal.create(MarketingBorrowingAgreementEditComponent, { i: { id: 0 }, record, }, { size: 600 }).subscribe(() => this.reload());
          }
        },
        {
          iif: (item) => item._auth.edit_return_date,
          text: '调整还期',
          click: (record) => {
            this.modal.create(MarketingBorrowingAgreementAdjustmentComponent, { i: { id: 0 }, record }, { size: 600 }).subscribe(() => this.reload());
          }
        },
        {
          text: (item) => `发货(${item.times ? item.times : 0})`,
          click: (record) => {
            this.modal.create(MarketingSaleagreementDeliveryDetailComponent, { record, pageType: 'agreement' }, { size: 1200 }).subscribe(() => this.reload());
          }
        },
        {
          iif: item => item._auth.delete,
          text: () => `<span class="red">删除</span>`,
          pop: {
            title: '确定要删除吗？',
          },
          click: (record) => {
            this._saleagreementService.removeLoan([record.id]).subscribe(res => {
              if (res.code === 0) {
                this.st.reload();
              }
            });
          }
        },
      ]
    }
  ];

  constructor(
    private _saleagreementService: SaleagreementService,
    public msg: NzMessageService,
    private _injector: Injector) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.id) {
        this.listQueryParams = params;
        this.params = Object.assign(this.params, this.listQueryParams);
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });
  }

  ngOnInit(): void { }
  /** 判断是否超期 */
  getDateClass(date) {
    return (
      new Date(`${date} 23:59`).getTime() >
      Date.now()
    );
  }
  /** 新增 */
  add() {
    let item = this.selectedRows
    const areSysCompanyIdsEqual = item.every(obj => obj.sys_company_id === first(item).sys_company_id);
    const areCompanyIdsEqual = item.every(obj => obj.company_id === first(item).company_id);
    const areSysCustomerIdsEqual = item.every(obj => obj.customer_id === first(item).customer_id);
    if (areSysCompanyIdsEqual && areCompanyIdsEqual) {
      const minCreatedAt = item.reduce((min, current) => {
        const currentDate = new Date(current.created_at);
        const minDate = new Date(min);
        return currentDate < minDate ? current.created_at : min;
      }, first(item).created_at);
      const maxTimes = item.reduce((max, current) => {
        return current.times > max ? current.times : max;
      }, first(item).times);
      let record = {
        created_at: minCreatedAt,
        sys_company_id: first(item).sys_company_id,
        company_id: first(item).company_id,
        customer_id: areSysCustomerIdsEqual ? first(item).customer_id : null,
        company: first(item).company,
        customer: areSysCustomerIdsEqual ? first(item).customer : null,
        loan_agreement_ids: this.getRowCheckIds(),
        maxTimes: maxTimes
      }
      this.modal
        .createStatic(MarketingBorrowingAgreementEditComponent, { i: { id: 0 }, record }, { size: 'md' })
        .subscribe(() => this.st.reload());
    } else {
      this.msg.info('请选择相同的所属公司跟配送公司!');
      return
    }
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._saleagreementService.removeLoan(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
