import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { isEmpty, join, isEqual, merge, groupBy } from 'lodash';
import { TableBasis } from '../../../table-basis';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { FlowService } from '../../../../service/flow.service';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';
import { uploadFile } from '../../../../models/upload/upload-file.model';
import { TransferHkdkPrint } from '../../../../shared/prints-tpl/transfer-khdk/transfer-hkdk.print';
import { SgRecognitionTransferApplyEditComponent } from '../edit/edit.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { FullSpinService } from '../../../../shared/components/full-spin/full-spin.service';
import { TransfersKdkCheckSingle } from '../../check-single/kdk-check-single';
import { ACLService } from '@delon/acl';

@Component({
  selector: 'app-sg-recognition-transfer-apply',
  templateUrl: './list.component.html',
  providers: [FullSpinService],
})
export class SgRecognitionTransferApplyListComponent extends TableBasis implements OnInit {
  url: string = '/sg/zk/list';
  exportUrl: string = '/sg/zk/export';
  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');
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
      skxtype_from: {
        type: 'string',
        title: '转出款项类型',
        enum: this.cacheService.getNone('ddl')['SG.PAYMENT.QR.SKXTYPE'],
        ui: {
          placeholder: '请选择转出款项类型',
          widget: 'select',
          allowClear: true,
        },
      },
      skxtype_to: {
        type: 'string',
        title: '转入款项类型',
        enum: this.cacheService.getNone('ddl')['SG.PAYMENT.QR.SKXTYPE'],
        ui: {
          placeholder: '请选择转入款项类型',
          widget: 'select',
          allowClear: true,
        },
      },
      payer_from: {
        type: 'string',
        title: '转出打款人',
        ui: { placeholder: '请填写转出打款人名称' },
      },
      payer_to: {
        type: 'string',
        title: '转入打款人',
        ui: { placeholder: '请填写转入打款人名称' },
      },
      delivery_company_to: {
        type: 'string',
        title: '转出单位',
        ui: { placeholder: '请填写转出单位名称' },
      },
      delivery_company_from: {
        type: 'string',
        title: '转入单位',
        ui: { placeholder: '请填写转入单位名称' },
      },
      operator_to: {
        type: 'string',
        title: '转出业务员',
        ui: { placeholder: '请填写转出业务员名称' },
      },
      operator_from: {
        type: 'string',
        title: '转入业务员',
        ui: { placeholder: '请填写转入业务员名称' },
      },
      manager_to: {
        type: 'string',
        title: '转出区域经理',
        ui: { placeholder: '请填写转出区域经理名称' },
      },
      manager_from: {
        type: 'string',
        title: '转入区域经理',
        ui: { placeholder: '请填写转入区域经理名称' },
      },
      'dept_ids_to[]': {
        type: 'string',
        title: '转出部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择转出部门',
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
      'dept_ids_from[]': {
        type: 'string',
        title: '转入部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择转入部门',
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
      qr_state: {
        type: 'string',
        title: '审核状态',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择审核状态' },
      },
      sd_state: {
        type: 'string',
        title: '生单状态',
        enum: [
          { label: '已生成', value: 1 },
          { label: '未生成', value: 0 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择生单状态' },
      },
      apply_date_from: {
        type: 'string',
        title: '申请日期',
        ui: { widget: 'date', end: 'apply_date_to' },
      },
      apply_date_to: {
        type: 'string',
        title: '申请日期',
        ui: { widget: 'date', end: 'apply_date_to' },
      },
      'flow_process[]': {
        type: 'string',
        title: '审批状态',
        enum: this.cacheService.getNone('ddl')['SGZK.FLOW_STATUS'],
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
        this.router.navigate(['/sg-recognition/sg-transfer-apply', record.id], { queryParams: this.exportParams });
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
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SGZK.FLOW_STATUS'], 'label', 'value'),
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
      title: '转出款项类型',
      index: 'skxtype_from_name',
    },
    {
      title: '转入款项类型',
      index: 'skxtype_to_name',
    },
    {
      title: '转出打款人', render: 'payer_from',
    },
    {
      title: '转入打款人', render: 'payer_to',
    },
    { title: '转出单位名称', index: 'company_from', render: 'company_from' },
    { title: '转入单位名称', index: 'company_to', render: 'company_to' },
    {
      title: '转出业务员',
      index: 'operator_from',
      render: 'operator_from',
    },
    {
      title: '转入业务员',
      index: 'operator_to',
      render: 'operator_to',
    },
    { title: '金额', index: 'amount' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '创建日期', index: 'created_at' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      className: 'operate text-center text-nowrap',
      buttons: [
        {
          acl: {
            ability: ['sg.zk.print'],
          },
          text: (item) => `打印(${item._print_count ? item._print_count : 0})`,
          click: (record: any) => {
            this.modal.createStatic(TransferHkdkPrint, {
              extraData: {
                id: record.id,
                creator: record.manager_from,
                updater: record.updater,
                created_at: record.apply_at,
                userjskj_name: record.userjskj ? record.userjskj.name : '',
                isBottomData: 'sgzk',
                skxtype_from_name: record.skxtype_from_name,
                skxtype_to_name: record.skxtype_to_name,
                userxskj_name: record.userxskj ? record.userxskj.name : '',
              },
              dtlData: {
                cpersonname: record.operator_to ? record.operator_to.name : '',
                ccusname: record.company_to ? record.company_to.name : '',
                region: record.region,
                hk_date: '',
                bank: '',
                amount: record.amount,
                hk_user: record.payer_from ? record.payer_from.name : '',
                cdepname: record.dept_to ? record.dept_to.name : '',
                memo: record.memo,
              },
              printParams: { type: 18, model_id: record.id }
            }, {
              size: 'md',
              modalOptions: { nzTitle: `打印-SG转款申请单:#${this.deepGet(record, 'id')}` }
            }).subscribe();
          }
        },
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal.create(SgRecognitionTransferApplyEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
        {
          text: '上传附件',
          iif: (item) => this.deepGet(item, '_auth.edit'),
          click: (record) => {
            this._injector.get(uploadFile).uploadFile(record.id, 110001, record.attach_files,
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
    private _sgRecognitionService: SgRecognitionService,
    public fullSpinService: FullSpinService) {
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

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(SgRecognitionTransferApplyEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe((id) => {
        this.st.reload();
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

  /** 当退出浏览附件时 */
  viewerHide(): void {
    this.imagesList = [];
  }
  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    this.modal.createStatic(ApproveFlowWarpComponent, { flowId: 20, data: rowData }, { size: 480 }).subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._sgRecognitionService.removeZk(ids).subscribe((res) => {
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
    this.fullSpinService.createOpen();
    this._sgRecognitionService
      .getZkSgList({ ids: this.selectedRows.map(m => m.id).join(',') })
      .subscribe(res => {
        this.fullSpinService.close();
        this.selectedRows.forEach(item => {
          if (Array.isArray(res.data)) {
            res.data.forEach(value => {
              if (item.id == value.id) {
                merge(value, { main: item });
              }
            });
          }
        });
        if (res.code === 0) {
          this.modal
            .createStatic(
              TransfersKdkCheckSingle,
              {
                printTplClass: TransferHkdkPrint,
                title: 'SG转款申请单',
                data: groupBy(res.data, o => o.id),
                type: 18,
                columns: [
                  { title: '业务经办人', index: 'operator_from.name' },
                  { title: '单位名称', index: 'company_from.name' },
                  { title: '区域', index: 'region' },
                  { title: '汇款日期', index: 'apply_at' },
                  { title: '汇入行', index: '' },
                  { title: '汇入金额', index: 'amount' },
                  { title: '汇款人(或单位)', index: 'payer_to.name' },
                  { title: '部门', index: 'dept_from.name' },
                  { title: '备注', index: 'memo' },
                ],
              },
              { size: 1200 },
            )
            .subscribe(() => this.reload());
        }
      });
  }
}
