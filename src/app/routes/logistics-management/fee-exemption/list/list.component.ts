import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import {
  transformUploadFile,
} from '../../../../utils/utils-function';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { Observable } from 'rxjs';
import { LogisticsManagementService } from '../../../../service/logistics-management.service';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { LogisticsManagementFeeExemptionEditComponent } from '../edit/edit.component';
import { LogisticsManagementFeeExemptionBindGoodsComponent } from '../bind-goods/bind-goods.component';
import { LogisticsManagementFeeExemptionBindProductsComponent } from '../bind-products/bind-products.component';

@Component({
  selector: 'app-logistics-management-fee-exemption-list',
  templateUrl: './list.component.html',
  styleUrls: [],
})
export class LogisticsManagementFeeExemptionListComponent extends TableBasis implements OnInit {
  url: string = '/delivery-fee-exempt/list';
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');
  searchSchema: SFSchema = {
    properties: {
      express_company_id: {
        type: 'string',
        title: '物流简称',
        enum: (this.cacheService.getNone('express_company') as any[]).map(m => ({ label: m.short_name, value: m.id })),
        ui: {
          widget: 'select',
          placeholder: '请选择物流简称',
        }
      },
      dept_name: {
        type: 'string',
        title: '部门名称',
        ui: {
          placeholder: '请输入部门名称',
        }
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    { title: '附件', index: 'attach_files', render: 'attach' },
    {
      title: '物流简称', index: 'express_company.short_name',
      filter: {
        key: 'express_company_id',
        menus: (this.cacheService.getNone('express_company') as any[]).map(m => ({ text: m.short_name, value: m.id })),
        multiple: false,
      }
    },
    { title: '部门名称', render: 'dept', renderTitle: 'dept' },
    { title: '发起量(件)', index: 'start_quantity', key: 'start_quantity', statistical: { type: 'sum', currency: false } },
    { title: '商业范围', index: 'business_scope_text' },
    { title: '产品范围', index: 'product_scope_text' },
    {
      title: '状态', type: 'tag', index: 'status', render: 'status',
      tag: {
        1: { text: '启用', color: 'green' },
        0: { text: '禁用', color: 'red' },
      },
    },
    { title: '备注', index: 'remark', render: 'remark' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      acl: {
        ability: ['delivery_fee_exempt.edit']
      },
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.createStatic(LogisticsManagementFeeExemptionEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
        {
          text: '关联商业',
          iif: (item) => item._auth.relation_business,
          click: (record) => {
            this.modal.createStatic(LogisticsManagementFeeExemptionBindProductsComponent, { i: { id: record.id }, record }, { size: 800 }).subscribe(() => {});
          }
        },
        {
          text: '关联货品',
          iif: (item) => item._auth.relation_product,
          click: (record) => {
            this.modal.createStatic(LogisticsManagementFeeExemptionBindGoodsComponent, { i: { id: record.id }, record }, { size: 800 }).subscribe(() => {});
          }
        },
        {
          text: '上传附件',
          iif: (item) => item._auth.upload_files,
          click: record => {
            this.uploadFile(record.id, record.attach_files, () =>
              this.reload(),
            ).subscribe(() => this.reload());
          },
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _logisticsManagementService: LogisticsManagementService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add() {
    this.modal
      .createStatic(LogisticsManagementFeeExemptionEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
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

  /** 豁免状态切换 */
  changeStatus(row): void {
    row.loading = true;
    this._logisticsManagementService.switchFeeExemptionStatus(row.id).subscribe(res => {
      if (res.code === 0) {
        row.loading = false;
      }
    });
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
        opid: '160001',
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

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._logisticsManagementService.deleteFeeExemption(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
