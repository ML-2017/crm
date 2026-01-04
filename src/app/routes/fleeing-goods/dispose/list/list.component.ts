import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { isEmpty, first } from 'lodash';
import { SaleagreementService } from '../../../../service/saleagreement.service';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { TableBasis } from '../../../table-basis';
import { ACLService } from '@delon/acl';
import { FleeingGoodsService } from '../../../../service/fleeing-goods.service';
import {
  transformUploadFile,
  transformSTColumnFilterMenu,
} from '../../../../utils/utils-function';
import { Observable } from 'rxjs';
import { FlowService } from '../../../../service/flow.service';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';

@Component({
  selector: 'app-fleeing-goods-dispose-list',
  templateUrl: './list.component.html',
})
export class FleeingGoodsDisposeListComponent extends TableBasis
  implements OnInit {
  url: string = '/fleeing-goods/handle/list';
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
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
        title: '申请ID',
        ui: { placeholder: '请填写申请ID' },
      },
      goods_name: {
        type: 'string',
        title: '产品名称',
        ui: { placeholder: '请填写产品名称' },
      },
      goods_type: {
        type: 'string',
        title: '规格',
        ui: { placeholder: '请填写规格' },
      },
      unactive_customer_name: {
        type: 'string',
        title: '被窜货业务员',
        ui: { placeholder: '请填写被窜货业务员' },
      },
      unactive_delivery_company_name: {
        type: 'string',
        title: '被窜货商业公司',
        ui: { placeholder: '请填写被窜货商业公司' },
      },
      unactive_user_name: {
        type: 'string',
        title: '被窜区域经理',
        ui: { placeholder: '请填写被窜区域经理' },
      },
      'unactive_dept_ids[]': {
        type: 'string',
        title: '被窜部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: false,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      customer_name: {
        type: 'string',
        title: '窜货业务员',
        ui: { placeholder: '请填写窜货业务员' },
      },
      delivery_company_name: {
        type: 'string',
        title: '窜货商业公司',
        ui: { placeholder: '请填写窜货商业公司' },
      },
      user_name: {
        type: 'string',
        title: '窜货区域经理',
        ui: { placeholder: '请填写窜货区域经理' },
      },
      province: {
        type: 'string',
        title: '窜货省份',
        ui: { placeholder: '请填写窜货身份' },
      },
      category: {
        type: 'string',
        title: '窜货分类',
        ui: { widget: 'select', placeholder: '请选择窜货分类' },
        enum: this.cacheService.getNone('ddl')['FLEEING_GOODS_CATEGORY'],
      },
      'dept_ids[]': {
        type: 'string',
        title: '窜货部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: false,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      flow_status: {
        type: 'string',
        title: '单据状态',
        ui: { widget: 'select', placeholder: '请选择单据状态' },
        enum: this.cacheService.getNone('ddl')['FLEEING_GOODS.FLOW_STATUS'],
      },
      handle_at_from: {
        type: 'string',
        title: '处理结束时间',
        ui: {
          widget: 'date',
          end: 'handle_at_to',
          format: 'YYYY-MM-DD',
        }
      },
      handle_at_to: {
        type: 'string',
        title: '处理结束时间',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
      batch_no: {
        type: 'string',
        title: '批号',
        ui: { placeholder: '请填写批号' },
      },
      s_batch_no: {
        type: 'string',
        title: '箱码',
        ui: { placeholder: '请填写箱码' },
      },
      box_code: {
        type: 'string',
        title: '盒码',
        ui: { placeholder: '请填写盒码' },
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
      title: '是否处理',
      index: 'is_handle',
      render: 'is_handle',
      filter: {
        multiple: false,
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
          { text: '空', value: 2 },
        ]
      },
    },
    {
      title: '单据状态',
      index: 'flow_status_name',
      filter: {
        key: 'flow_status',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['FLEEING_GOODS.FLOW_STATUS'], 'label', 'value'),
        multiple: false,
      }
    },
    {
      title: '被窜业务员',
      render: 'unactive_customer',
    },
    {
      title: '被窜商业公司',
      index: 'unactive_delivery_company',
      render: 'unactive_delivery_company',
    },
    {
      title: '被窜区域经理',
      render: 'unactive_user',
    },
    {
      title: '被窜部门',
      render: 'unactive_dept',
    },
    {
      title: '窜货业务员',
      render: 'customer',
    },
    {
      title: '窜货商业公司',
      render: 'delivery_company',
    },
    {
      title: '窜货区域经理',
      render: 'user',
    },
    {
      title: '窜货部门',
      render: 'dept',
    },
    {
      title: '处理结束时间',
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
      index: 'handle_at',
    },
    { title: '更新人', render: 'updater', },
    {
      title: '更新时间',
      type: 'date',
      index: 'updated_at',
    },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      className: 'text-center text-nowrap',
      buttons: [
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
    private _fleeingGoodsService: FleeingGoodsService,
    private _injector: Injector,
    private _flowService: FlowService,
    private _aclService: ACLService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {

    if (this.canXsjlAcl) {
      this.tabIndex = 0;
    }

    this.listQueryParams['me_check'] = this.tabIndex;
  }
  /** 标签权限控制 */
  get canXsjlAcl(): boolean {
    return this._aclService.can({ role: ['xsjl'] });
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
    // this.modal
    //   .createStatic(
    //     MarketingSaleagreementEditComponent,
    //     { i: { id: 0 } },
    //     { size: 700 },
    //   )
    //   .subscribe(id => {
    //     if (id) {
    //       this.reload();
    //       this.router.navigate(['/marketing/saleagreement', id]);
    //     }
    //   });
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
        opid: '90002',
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
    this.router.navigate(['/fleeing-goods/dispose', record.id], {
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
    this._fleeingGoodsService.deleteFleeingGoodsHandle(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
