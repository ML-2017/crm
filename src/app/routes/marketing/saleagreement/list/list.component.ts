import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { isEmpty, first } from 'lodash';
import { SaleagreementService } from '../../../../service/saleagreement.service';
import { MarketingSaleagreementEditComponent } from '../edit/edit.component';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { TableBasis } from '../../../table-basis';
import { ACLService } from '@delon/acl';
import {
  transformUploadFile,
  transformSTColumnFilterMenu,
} from '../../../../utils/utils-function';
import { Observable } from 'rxjs';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';

@Component({
  selector: 'app-marketing-saleagreement-list',
  templateUrl: './list.component.html',
})
export class MarketingSaleagreementListComponent extends TableBasis
  implements OnInit {
  url: string = '/agreement/list';
  exportUrl: string = '/agreement/export';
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
  /** 货款结算方式 */
  settleType = this.cacheService.getNone('ddl')['SALE_AGREEMENT.SETTLE_TYPE'];
  @ViewChild('carousel', { static: true }) carousel: any;
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入协议ID' },
      },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择所属公司',
        },
      },
      customer_id: {
        type: 'string',
        title: '客户ID',
        ui: { placeholder: '请输入客户ID' },
      },
      customer_name: {
        type: 'string',
        title: '客户名称',
        ui: { placeholder: '请输入客户名称' },
      },
      manager_name: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请输入区域经理' },
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' },
      },
      company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请输入配送公司名称' },
      },
      type: {
        type: 'string',
        title: '协议类型',
        enum: this.cacheService.getNone('ddl')['AGREEMENT.TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择协议类型',
        },
      },
      agno: {
        type: 'string',
        title: '协议编码',
        ui: { placeholder: '请输入协议编码' },
      },
      verify_code: {
        type: 'string',
        title: '审核编码',
        ui: { placeholder: '请输入审核编码' },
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
          dropdownStyle: { height: '50vh', 'overflow-y': 'auto' },
        },
      },
      is_date_valid: {
        type: 'string',
        title: '是否有效',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择是否有效',
        },
      },
      'flow_process[]': {
        type: 'string',
        title: '流程步骤',
        enum: this.cacheService
          .getNone<any[]>('flow_process')
          .filter(v => v.flow_id === 5)
          .map(m => {
            return { label: m.name, value: m.id };
          }),
        ui: {
          placeholder: '请选择流程步骤',
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
        },
      },
      begin_date_from: {
        type: 'string',
        title: '生效日期',
        ui: { widget: 'date', end: 'begin_date_to', format: 'YYYY-MM-DD' },
      },
      begin_date_to: {
        type: 'string',
        title: '生效日期止',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      },
      end_date_from: {
        type: 'string',
        title: '失效日期',
        ui: { widget: 'date', end: 'end_date_to', format: 'YYYY-MM-DD' },
      },
      end_date_to: {
        type: 'string',
        title: '失效日期止',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      },
      created_at_from: {
        type: 'string',
        title: '创建日期',
        ui: { widget: 'date', end: 'created_at_to', format: 'YYYY-MM-DD' },
      },
      created_at_to: {
        type: 'string',
        title: '创建日期止',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      },
      updated_at_from: {
        type: 'string',
        title: '更新日期',
        ui: { widget: 'date', end: 'updated_at_to', format: 'YYYY-MM-DD' },
      },
      updated_at_to: {
        type: 'string',
        title: '更新日期止',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      },
    },
  };
  columns: STColumn[] = [
    { title: 'ID', type: 'checkbox', fixed: 'left' },
    {
      title: 'ID',
      sort: { default: 'descend' },
      index: 'id',
      render: 'id',
      fixed: 'left',
      width: '60px',
    },
    {
      title: '附件',
      index: 'attach',
      render: 'attach',
      fixed: 'left',
      width: 80,
    },
    {
      title: '审批状态',
      index: 'flow_status',
      render: 'flow_status',
      fixed: 'left',
      width: 100,
      filter: {
        key: 'flow_process',
        menus: this.cacheService
          .getNone<any[]>('flow_process')
          .filter(v => v.flow_id === 5)
          .map(m => {
            return { text: m.name, value: m.id };
          }),
        multiple: true,
      },
    },
    {
      title: '所属公司',
      index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('companies'),
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '客户名称',
      render: 'customer',
      filter: {
        type: 'keyword',
        key: 'customer_name',
      },
    },
    {
      title: '配送公司',
      index: 'company.name',
      render: 'company',
      filter: {
        type: 'keyword',
        key: 'company_name',
      },
    },
    {
      title: '协议类型',
      index: 'type_name',
      filter: {
        key: 'type',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('ddl')['AGREEMENT.TYPE'],
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    // {
    //   title: '协议借支',
    //   index: 'is_provisional',
    //   type: 'yn',
    //   yn: { truth: 1 },
    //   filter: {
    //     key: 'is_provisional',
    //     menus: [
    //       { text: '是', value: 1 },
    //       { text: '否', value: 0 },
    //     ],
    //     multiple: false,
    //   },
    // },
    {
      title: '协议编码',
      index: 'agno',
      filter: {
        type: 'keyword',
        key: 'agno',
      },
    },
    {
      title: '是否有效',
      index: 'is_date_valid',
      type: 'yn',
      filter: {
        key: 'is_date_valid',
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      },
    },
    {
      title: '生效日期',
      sort: true,
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
      index: 'begin_date',
    },
    {
      title: '失效日期',
      sort: true,
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
      index: 'end_date',
      render: 'end_date',
    },
    {
      title: '创建日期',
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
      index: 'created_at',
    },
    {
      title: '审核编码', index: 'verify_code',
      filter: {
        type: 'keyword',
        key: 'verify_code',
      },
    },
    { title: '区域经理', render: 'creator' },
    { title: '部门名称', index: 'creator.dept_name' },
    { title: '协议销售范围', index: 'cover_area', render: 'cover_area' },
    // { title: '补充条款', index: 'supplementary_provision', render: 'supplementary' },
    // { title: '最后修改人', render: 'updater', },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      className: 'text-center text-nowrap',
      acl: {
        ability: ['saleagreement.edit'],
      },
      buttons: [
        {
          iif: item => item._auth.edit,
          text: '编辑',
          click: record => {
            this.modal
              .create(
                MarketingSaleagreementEditComponent,
                { record },
                { size: 700 },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          acl: {
            ability: ['saleagreement.create'],
          },
          text: '复制',
          click: record => {
            this.modal
              .create(
                MarketingSaleagreementEditComponent,
                {
                  isCopy: true,
                  record,
                },
                { size: 700 },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          text: '上传附件',
          click: record => {
            this.uploadFile(record.id, record.attach_files, () =>
              this.reload(),
            ).subscribe(() => this.reload());
          },
        },
      ],
    },
  ];

  constructor(
    private _saleagreementService: SaleagreementService,
    private _injector: Injector,
    private _aclService: ACLService,

  ) {
    super(_injector);
  }

  /** 标签权限控制 */
  get canXsjlAcl(): boolean {
    return this._aclService.can({ role: ['xsjl'] });
  }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      const { id } = params;
      if (id) {
        this.STConfig.req.params = { company_id: id };
        this.rts.title = `商业公司协议列表(${id})`;
      }

      //表格处理
      this.resprocessCallback = (data: any[]) => {
        data.forEach(item => {
          const temp = new Date(item.end_date).getTime() - Date.now();
          //判断协议距离失效小于15天
          item['isTemporary'] =
            item.end_date && temp > 0 && temp < 15 * 24 * 60 * 60 * 1000;
        });
        return data;
      };

      this.dataSend.listen.subscribe(param => {
        if (param.event === 'agreementRes') {
          this.st.reload();
        }
      });

      if (this.canXsjlAcl) {
        this.tabIndex = 0;
      }

      this.listQueryParams['me_check'] = this.tabIndex;
    });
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
      .createStatic(
        MarketingSaleagreementEditComponent,
        { i: { id: 0 } },
        { size: 700 },
      )
      .subscribe(id => {
        if (id) {
          this.reload();
          this.router.navigate(['/marketing/saleagreement', id]);
        }
      });
  }

  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    this.modal
      .createStatic(
        ApproveFlowWarpComponent,
        { flowId: 5, data: rowData },
        { size: 480 },
      )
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
  uploadFile(
    pkid: number,
    files: string[],
    removeCallback?: Function,
    callback?: Function,
  ): Observable<boolean> {
    const f = transformUploadFile(files);
    return this.modal.createStatic(
      AttachUploadComponent,
      {
        pkid: pkid,
        opid: '67025',
        fileLists: f /*fileType: 'image/png,image/jpeg,image/bmp'*/,
        removeCallback: removeCallback,
      },
      {
        size: 'md',
        modalOptions: {
          nzOnCancel: () => {
            if (typeof callback === 'function') {
              callback();
            }
          },
        },
      },
    );
  }

  /**
   * 查看
   * @param {any} item
   */
  view(record: any): void {
    this.router.navigate(['/marketing/saleagreement', record.id], {
      queryParams: this.exportParams,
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
   * 判断是压缩包还是图片
   * @param {string} file_name
   */
  isFileImg(file_name: string): boolean {
    return file_name.indexOf('.rar') !== -1 ? false : true;
  }

  /**
   * 筛选图片
   * @param {any[]} items 被筛选原数组
   * @returns {any} 返回图片列表, 如果有
   */
  filterImages(items): object | any[] {
    const isType = !isEmpty(items) && this.isFileImg(items[0].file_name);
    if (isType) {
      return items.map(val => {
        return { file_name: val.file_name, show_path: val.show_path };
      });
    }
    return {
      file_name: first(items).file_name,
      show_path: first(items).show_path,
    };
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._saleagreementService.remove(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
