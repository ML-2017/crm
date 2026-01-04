import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { RecognitionBase } from '../../sg-recognition.base';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { filterSysCompany } from '../../../../utils/utils';
import { SgRecognitionTransferSgRefundApplyEditComponent } from '../refund-edit/edit.component';
import { SgRecognitionTransferSgEditComponent } from '../transfer-edit/edit.component';
import { NzMessageService } from 'ng-zorro-antd/message';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-transfers-money-transfer-list',
  templateUrl: './list.component.html',
})
export class SgTransfersMoneyTransferListComponent extends RecognitionBase implements OnInit {
  url: string = '/sg/zk-payment/list';
  exportUrl: string = '/sg/zk-payment/export';
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  /** 筛选所属公司 */
  filterSysCompanyId: number = this.userBindSysCompany[0].id;
  /** 所属公司 */
  sysCompanyOptions = this.cacheService.getNone('companies');
  params: any = {
    sys_company_id: this.filterSysCompanyId
  };

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
      },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: {
          placeholder: '请选择所属公司',
          widget: 'select',
          allowClear: true,
        },
      },
      payer: {
        type: 'string',
        title: '打款人',
        ui: { placeholder: '请填写打款人名称' },
      },
      delivery_company: {
        type: 'string',
        title: '单位名称',
        ui: { placeholder: '请填写单位名称' },
      },
      operator: {
        type: 'string',
        title: '业务员名称',
        ui: { placeholder: '请填写业务员名称' },
      },
      'dept_ids[]': {
        type: 'string',
        title: '部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: {
            height: '50vh',
            'overflow-y': 'auto',
          },
        },
      },
      manager: {
        type: 'string',
        title: '区域经理名称',
        ui: { placeholder: '请填写区域经理名称' },
      },
      skxtype: {
        type: 'string',
        title: '款项类型',
        enum: this.cacheService.getNone('ddl')['SG.PAYMENT.QR.SKXTYPE'],
        ui: {
          placeholder: '请选择款项类型',
          widget: 'select',
          allowClear: true,
        },
      },
      req_type: {
        type: 'string',
        title: '来源单据名称',
        enum: [
          { label: 'SG转款申请', value: 1 },
          { label: 'SG退款申请', value: 2 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择来源单据名称' },
      },
      req_id: {
        type: 'string',
        title: '来源单号',
        ui: {
          placeholder: '请输入来源单号',
        },
      },
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id', fixed: 'left' },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '打款人', index: 'payer.name', render: 'payer' },
    { title: '单位名称', index: 'company.name', render: 'company' },
    {
      title: '业务员名称',
      index: 'operator',
      render: 'operator',
    },
    { title: '部门', index: 'dept.name', render: 'dept' },
    { title: '区域经理', index: 'manager.name', render: 'manager' },
    { title: '金额', index: 'amount' },
    { title: '核销金额', index: 'hx_money', render: 'hx_money' },
    {
      title: '可用金额', index: 'no_hx_money', filter: {
        key: 'has_ye',
        menus: [
          { text: '有余额', value: 1 },
          { text: '无余额', value: 0 },
        ],
        multiple: false,
      },
      key: 'no_hx_money',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '款项类型',
      index: 'skxtype_name',
      filter: {
        key: 'skxtype',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['SG.PAYMENT.QR.SKXTYPE'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '来源单据名称', index: 'req_type_name', filter: {
        key: 'req_type',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['PUBZK.REQ_TYPE.SG'], 'label', 'value'),
      }
    },
    {
      title: '来源单号', index: 'req_id', type: 'link',
      click: (item) => {
        this.router.navigate(['sg-recognition/sg-transfer-apply'], { queryParams: { id: item.req_id, pi: 1 } });
      }
    },
    { title: '生单状态', index: 'sd_state', render: 'sd_state' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '创建日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'created_at' },
    { title: '更新日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'updated_at' },
  ];

  constructor(
    private _injector: Injector,
    public _sgRecognitionService: SgRecognitionService,
    private message: NzMessageService) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.keyword) {
        this.listQueryParams = params;
        this.params = Object.assign(this.params, this.listQueryParams);
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });
  }

  ngOnInit(): void {
    if (Object.keys(this.listQueryParams).length < 1) {
      this.activatedRoute.queryParams.subscribe(params => {
        this.listQueryParams = Object.assign({}, params, this.listQueryParams);
      });
    }
  }
  // 退款
  sgRefund() {
    let status = this.selectedRows.every((ele, index) => {
      return ele.sys_company_id === this.selectedRows[0].sys_company_id && ele.skxtype === this.selectedRows[0].skxtype && ele.payer_id === this.selectedRows[0].payer_id && ele.dept_id === this.selectedRows[0].dept_id;
    })
    if (!status) {
      this.message.info('批量选中的行记录中的所属公司、款项类型、打款人、部门必须一致!');
      return
    }
    const ids: number[] = this.getRowCheckIds();
    this.modal
      .createStatic(SgRecognitionTransferSgRefundApplyEditComponent, { i: { id: 0 }, ids: ids, type: 'sg_zk', sys_company_id: this.filterSysCompanyId }, { size: 'md' })
      .subscribe(() => {
        this.st.reload();
      });
  }
  //转款
  sgTransfer() {
    let status = this.selectedRows.every((ele, index) => {
      return ele.sys_company_id === this.selectedRows[0].sys_company_id && ele.skxtype === this.selectedRows[0].skxtype && ele.payer_id === this.selectedRows[0].payer_id && ele.dept_id === this.selectedRows[0].dept_id;
    })
    if (!status) {
      this.message.info('批量选中的行记录中的所属公司、款项类型、打款人、部门必须一致!');
      return
    }
    const ids: number[] = this.getRowCheckIds();
    this.modal
      .createStatic(SgRecognitionTransferSgEditComponent, { i: { id: 0 }, ids: ids, type: 'sg_zk', sys_company_id: this.filterSysCompanyId }, { size: 'md' })
      .subscribe(() => {
        this.st.reload();
      });
  }
  /**
   * 表头所属公司筛选
   * @param {number|number[]}
   * @returns {void}
   */
  sysCompanyChange(value: number | number[]): void {
    this.params.sys_company_id = value;
    this.st.reload({ sys_company_id: value });
  }

  /**
* 查看
* @param {any} data 行数据
*/
  viewPage(data): void {
    this.router.navigate(['recognition/hkhx'], {
      queryParams: { sg_zk_id: data.id, pi: 1 },
    });
  }
}
