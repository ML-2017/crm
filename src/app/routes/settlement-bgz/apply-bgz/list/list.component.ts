import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { Observable } from 'rxjs';
import { TableBasis } from '../../../table-basis';
import { JbbPrint } from '../../../../shared/prints-tpl/js-jbb/jbb.print';
import { SettlementApplyBgzEditComponent } from '../edit/edit.component';
import { transformUploadFile } from '../../../../utils/utils-function';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';
import { year, month, transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { ACLService } from '@delon/acl';

@Component({
  selector: 'app-settlement-apply-bgz-list',
  templateUrl: './list.component.html',
})
export class SettlementApplyBgzListComponent extends TableBasis implements OnInit {
  url: string = '/deposit/apply/list';
  /** 当前标签下标 */
  tabIndex: number = 1;
  /** 标签 */
  tabs: any[] = [
    { name: '所有单据' },
    { name: '待我审批' },
  ];
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');

  searchSchema: SFSchema = {
    properties: {
      start_year: {
        type: 'string',
        title: '开始年度',
        enum: year().map(m => ({ label: `${m}年`, value: m })),
        ui: {
          widget: 'select',
          placeholder: '请选择开始年度',
          allowClear: true,
        }
      },
      end_year: {
        type: 'string',
        title: '结束年度',
        enum: year().map(m => ({ label: `${m}年`, value: m })),
        ui: {
          widget: 'select',
          placeholder: '请选择结束年度',
          allowClear: true,
        }
      },
      start_month: {
        type: 'string',
        title: '开始月度',
        enum: month().map(m => ({ label: `${m}月`, value: m })),
        ui: {
          widget: 'select',
          placeholder: '请选择开始月度',
          allowClear: true,
        }
      },
      end_month: {
        type: 'string',
        title: '结束月度',
        enum: month().map(m => ({ label: `${m}月`, value: m })),
        ui: {
          widget: 'select',
          placeholder: '请选择结束月度',
          allowClear: true,
        }
      },
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: { placeholder: '请输入销售申请单号' },
      },
      customer_name: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请填写业务员' }
      },
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请填写配送公司' }
      },
      creator_name: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请填写区域经理' }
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
          dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
        }
      },
      'flow_process[]': {
        type: 'string',
        title: '流程步骤',
        enum: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id === 7).map((m) => {
          return { label: m.name, value: m.id };
        }),
        ui: {
          widget: 'select',
          placeholder: '请选择流程步骤',
          allowClear: true,
          mode: 'multiple',
        }
      },
      create_date_from: {
        type: 'string',
        title: '创建日期起',
        ui: { widget: 'date', end: 'create_date_to', format: 'YYYY-MM-DD' }
      },
      create_date_to: {
        type: 'string',
        title: '创建日期止',
        ui: { widget: 'date', format: 'YYYY-MM-DD' }
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'index', type: 'checkbox', fixed: 'left' },
    {
      title: 'ID', index: 'id', type: 'link', width: '60px', fixed: 'left',
      click: (record) => {
        this.router.navigate(['/settlement-bgz/apply', record.id], { queryParams: this.exportParams });
      }
    },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '附件', index: 'attach', render: 'attach' },
    {
      title: '流程', index: 'flow_status', render: 'flow_status',
      filter: {
        key: 'flow_process',
        menus: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id === 7).map((m) => {
          return { text: m.name, value: m.id };
        }),
        multiple: true,
      },
    },
    { title: '部门', index: 'dept.name', renderTitle: 'dept', render: 'dept' },
    { title: '年度', index: 'year' },
    { title: '月度', index: 'month' },
    { title: '本单结算差额', type: 'number', index: 'order_diff_money', key: 'order_diff_money', statistical: { type: 'sum', currency: false } },
    { title: '费用支持', type: 'number', index: 'support_fee', key: 'support_fee', statistical: { type: 'sum', currency: false } },
    { title: '费用支持备注', index: 'support_fee_remark', render: 'support_fee_remark' },
    { title: '价税合计', index: 'total_isum', key: 'total_isum', statistical: { type: 'sum', currency: false } },
    { title: '税额汇总', type: 'number', index: 'total_tax_money', key: 'total_tax_money', statistical: { type: 'sum', currency: false } },
    {
      title: '扣除发货未回款',
      type: 'number',
      index: 'uncollected_money',
      key: 'uncollected_money',
      statistical: {
        type: 'sum',
        currency: false,
      }
    },
    { title: '扣除发货未回款备注', index: 'uncollected_money_remark', render: 'uncollected_money_remark' },
    { title: '应扣除提成', type: 'number', index: 'commission' },
    { title: '应扣除提成备注', index: 'commission_remark', render: 'commission_remark' },
    { title: '承兑回款金额', type: 'number', index: 'receivable_money', key: 'receivable_money', statistical: { type: 'sum', currency: false } },
    { title: '承兑扣点', index: 'deduct_point' },
    { title: '承兑手续费', type: 'number', index: 'service_fee', key: 'service_fee', statistical: { type: 'sum', currency: false } },
    { title: '其他', index: 'other_fee' },
    { title: '其他备注', index: 'other_fee_remark', render: 'other_fee_remark' },
    { title: '当月费用', type: 'number', index: 'month_dept_fee', key: 'month_dept_fee', statistical: { type: 'sum', currency: false } },
    { title: '本月结算余额', type: 'number', index: 'month_balance', key: 'month_balance', statistical: { type: 'sum', currency: false } },
    { title: '上月止结算余额', type: 'number', index: 'remain_balance', key: 'remain_balance', statistical: { type: 'sum', currency: false } },
    { title: '本月支出', type: 'number', index: 'month_pay' },
    { title: '累计结算余额', type: 'number', index: 'total_balance', key: 'total_balance', statistical: { type: 'sum', currency: false } },
    { title: '备注', index: 'remark', render: '备注' },
    { title: '结算日期', type: 'date', index: 'created_at' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      className: 'text-center text-nowrap',
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(SettlementApplyBgzEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
        {
          text: '打印',
          click: (record) => {
            this.modal.createStatic(JbbPrint, { extraData: record, printParams: { type: 2, model_id: record.id } }, {
              size: 'md',
              modalOptions: { nzTitle: `打印-结算申请单:#${record.id}` },
            }).subscribe();
          }
        },
        {
          text: '上传附件',
          iif: (item) => item._auth.import,
          click: (record) => {
            this.uploadFile(record.id, record.attach_files, () => this.reload()).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _aclService: ACLService,
    private _settlementApplyBgzService: SettlementApplyBgzService) {
    super(_injector);
  }

  /** 标签权限控制 */
  get canXsjlAcl(): boolean {
    return this._aclService.can({ role: ['xsjl'] });
  }

  ngOnInit(): void {

    if (this.canXsjlAcl) {
      this.tabIndex = 0;
    }

    this.listQueryParams['me_check'] = this.tabIndex;
  }

  /**
   * 标签页当前激活
   * @param {number} index
   */
  tabSelectIndexChange(index: number): void {
    this.listQueryParams['me_check'] = index;
    this.reload();
  }

  add(): void {
    this.modal
      .createStatic(SettlementApplyBgzEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.reload());
  }

  /**
   * 上传附件
   * @param {number} pkid 对应记录ID
   * @param {string[]} files 附件地址
   * @param {FUnction} removeCallback 删除附件成功后的回调
   * @param {Function} callback 关闭模态框的回调
   * @returns {boolean} 成功返回true
   */
  uploadFile(pkid: number, files: string[], removeCallback?: Function, callback?: Function): Observable<boolean> {
    const f = Array.isArray(files) ? transformUploadFile(files) : [];
    return this.modal
      .createStatic(AttachUploadComponent,
        {
          pkid: pkid,
          opid: '70001',
          fileLists: f, /*, fileType: 'image/png,image/jpeg,image/bmp'*/
          removeCallback: removeCallback,
        }, {
        size: 'md', modalOptions: {
          nzOnCancel: () => {
            if (typeof callback === 'function') {
              callback();
            }
          }
        }
      });
  }

  /**
   * 查看协议附件
   * @param {any[]} files 附件列表
   */
  viewAttach(files: any[], i, file: any,): void {
    this.initImagesIndex = i;
    this.imagesList = files
      .map(m => {
        return this.isImg(m.file_name)
          ? { title: m.file_name, src: m.show_path }
          : null;
      })
      .filter(v => !!v);
    if (files.length != this.imagesList.length) {
      const matchedFile = this.imagesList.findIndex(img => img.title === file.file_name);
      this.initImagesIndex = matchedFile !== -1 ? matchedFile : 0; // 如果没有找到，默认赋值为0
    }
  }

  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    this.modal.createStatic(ApproveFlowWarpComponent, { flowId: 7, data: rowData }, { size: 480 }).subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._settlementApplyBgzService.remove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
