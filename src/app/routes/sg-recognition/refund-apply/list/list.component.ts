import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { FlowService } from '../../../../service/flow.service';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';
import { TransferBzjtkPrint } from '../../../../shared/prints-tpl/transfer-bzjtk/transfer-bzjtk.print';
import { TransferBzjtkSzPrint } from '../../../../shared/prints-tpl/transfer-bzjtk-sz/transfer-bzjtk-sz.print';
import { uploadFile } from '../../../../models/upload/upload-file.model';
import { SgRecognitionRefundApplyEditComponent } from '../edit/edit.component';
import { TransfersCheckSingle } from '../../check-single/check-single';
import { cloneDeep } from 'lodash';
import { PrintTplClass } from '../../../../interface/component/print.interface';
import { ACLService } from '@delon/acl';

@Component({
  selector: 'app-sg-recognition-refund-apply-list',
  templateUrl: './list.component.html',
})
export class SgRecognitionRefundApplyListComponent extends TableBasis implements OnInit {
  url: string = '/sg/tk/list';
  exportUrl: string = '/sg/tk/export';
  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');
  /** 当前标签下标 */
  tabIndex: number = 1;
  /** 标签 */
  tabs: any[] = [
    { name: '所有单据' },
    { name: '待我审批' },
  ];
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入价格申请单编号' },
      },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择所属公司'
        },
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
      manager: {
        type: 'string',
        title: '区域经理名称',
        ui: { placeholder: '请填写区域经理名称' },
      },
      'dept_ids[]': {
        type: 'string',
        title: '货品部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择货品部门',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      sd_state: {
        type: 'string',
        title: '审核状态',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择审核状态' },
      },
      apply_date_from: {
        type: 'string',
        title: '交易时间',
        ui: { widget: 'date', end: 'apply_date_to' },
      },
      apply_date_to: {
        type: 'string',
        title: '交易时间',
        ui: { widget: 'date', end: 'jy_date_to' },
      },
      'flow_process[]': {
        type: 'string',
        title: '审批状态',
        enum: this.cacheService.getNone('ddl')['SGTK.FLOW_STATUS'],
        ui: {
          widget: 'select',
          mode: 'multiple',
          allowClear: true,
          placeholder: '请选择审批状态',
        },
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: 'ID',
      index: 'id',
      type: 'link',
      sort: { default: 'descend' },
      width: '60px',
      fixed: 'left',
      click: (record: STData) => {
        this.router.navigate(['/sg-recognition/sg-refund-apply', record.id], { queryParams: this.exportParams });
      }
    },
    {
      title: '所属公司',
      index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      },
    },
    {
      title: '打印状态', index: '_print_count', format: (item) => `${item._print_count ? '已打印' : '未打印'}`,
      filter: {
        key: 'is_print',
        menus: [{ text: '未打印', value: 0 }, { text: '已打印', value: 1 }],
        multiple: false,
      }
    },
    { title: '附件', index: 'attach', render: 'attach' },
    {
      title: '审批状态',
      index: 'check_result',
      render: 'check_result',
      filter: {
        key: 'flow_process',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SGTK.FLOW_STATUS'], 'label', 'value'),
        multiple: true,
      },
    },
    {
      title: '生单状态', index: 'sd_state_name',
      filter: {
        key: 'sd_state',
        menus: [{ text: '未生成', value: 0 }, { text: '已生成', value: 1 }],
        multiple: false,
      }
    },
    { title: '申请日期', sort: true, type: 'date', index: 'apply_at', dateFormat: 'YYYY-MM-DD', },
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
      title: '收款类型', index: 'type_name',
      filter: {
        key: 'type',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['SG-TK.TYPE'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '打款人', render: 'payer',
    },
    { title: '单位名称', index: 'company', render: 'company' },
    {
      title: '业务员名称',
      index: 'operator',
      render: 'operator',
    },
    { title: '金额', index: 'amount' },
    {
      title: '区域经理',
      index: 'manager',
      render: 'manager',
    },
    { title: '部门名称', index: 'dept_name', render: 'dept' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      className: 'operate text-center text-nowrap',
      buttons: [
        {
          acl: {
            ability: ['sg.tk.print'],
          },
          text: (item) => `打印(${item._print_count ? item._print_count : 0})`,
          click: (record: any) => {
            record.isSg = true;
            record.manager = record.creator
            this.modal.createStatic(record.type == 2 ? TransferBzjtkSzPrint : TransferBzjtkPrint, {
              extraData: record,
              printParams: { type: 19, model_id: record.id }
            }, {
              size: 'md',
              modalOptions: { nzTitle: `打印SG退款申请单:#${this.deepGet(record, 'id')}` }
            }).subscribe();
          }
        },
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal.create(SgRecognitionRefundApplyEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
        {
          text: '上传附件',
          iif: (item) => this.deepGet(item, '_auth.edit'),
          click: (record) => {
            this._injector.get(uploadFile).uploadFile(record.id, 110002, record.attach_files,
              () => this.reload()).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _flowService: FlowService,
    private _aclService: ACLService,
    private _sgRecognitionService: SgRecognitionService) {
    super(_injector);
  }

  /** 标签权限控制 */
  get canXsjlAcl(): boolean {
    return this._aclService.can({ role: ['xsjl'] });
  }

  ngOnInit(): void {
    if (Object.keys(this.listQueryParams).length < 1) {
      this.activatedRoute.queryParams.subscribe(params => {
        this.listQueryParams = Object.assign({}, params, this.listQueryParams);
      });
    }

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

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(SgRecognitionRefundApplyEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => {
        this.st.reload();
      });
  }

  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    this.modal.createStatic(ApproveFlowWarpComponent, { flowId: 21, data: rowData }, { size: 480 }).subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._sgRecognitionService.removeTk(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
  comparison(num1, num2): any {
    if (Number(num1) >= Number(num2)) {
      return true
    } else {
      return false
    }
  }
  /**
 * 批量打印-审单
 * @returns {void}
 */
  checkSingle(): void {
    let items = cloneDeep(this.selectedRows);
    items.forEach(ele => {
      ele.isSg = true;
      ele.manager = ele.creator
    });
    this.modal.createStatic(TransfersCheckSingle, {
      printTplClass: <PrintTplClass[]>[{
        class: TransferBzjtkSzPrint,
        term: (item) => item.type == 2,
      }, {
        class: TransferBzjtkPrint,
        term: (item) => item.type != 2,
      }],
      title: 'SG退款申请单',
      data: items,
      type: 19,
      columns: [
        { title: '编号', index: 'id' },
        { title: '转款日期', index: 'apply_at' },
        { title: '款项类型', index: 'skxtype_name' },
        { title: '单位名称', index: 'company.name' },
        { title: '区域经理', index: 'creator.name' },
        { title: '部门名称', index: 'dept.name' },
        { title: '金额', index: 'amount' },
        { title: '转款原因', index: 'memo' },
      ]
    }, { size: 1200 }).subscribe(() => this.reload());
  }
}
