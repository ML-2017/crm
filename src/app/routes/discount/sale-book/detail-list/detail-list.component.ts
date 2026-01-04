import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { Observable } from 'rxjs';
import { isEmpty, first } from 'lodash';
import { NzModalRef, NzMessageService } from 'ng-zorro-antd';
import { filterSysCompany } from '../../../../utils/utils';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
import { DiscountSaleBookRechargeComponent } from '../recharge/recharge.component';
import { transformUploadFile, transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-discount-sale-book-detail-list',
  templateUrl: './detail-list.component.html',
  styles: [`
  .type-tag {
      color: #ffffff;
      i {
        font-style: normal; font-size: 10px; margin-left: 6px; border-radius: 4px; padding: 1px 3px;
        &.back {
          background: #f5222d;
        }
        &.repair {
          background: #008dde;
        }
        &.barter {
          background: #ff9000;
        }
      }
    }
  `],
})
export class DiscountSaleBookDetailListComponent extends TableBasis implements OnInit {
  url: string = '';
  exportUrl: string = '/discount/sale-dtl/export';
  record: any
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  @ViewChild('asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  searchSchema: SFSchema = {
    properties: {
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', },
    {
      title: '附件',
      index: 'attach',
      render: 'attach',
      fixed: 'left',
    },
    {
      title: '所属公司', index: 'sale_discount.sys_company.name', filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '状态', render: 'status_name' },
    {
      title: '来源', index: 'source_type_name',
      filter: {
        key: 'source_type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_DISCOUNT_DTL.SOURCE_TYPE'], 'label', 'value'),
        multiple: false,
      }
    },
    { title: '来源单号', index: 'main_id', render: 'main_id' },
    {
      title: '审批状态', index: 'main._flow.status_name', filter: {
        key: 'flow_status',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_REQ.FLOW_STATUA'], 'label', 'value'),
        multiple: false,
      }
    },
    { title: '业务员', index: 'sale_discount.operator.name', render: 'operator' },
    { title: '金额', index: 'money', key: 'money', statistical: { type: 'sum', currency: false } },
    { title: '备注', index: 'remark', render: 'remark' },
    { title: '创建日期', index: 'created_at' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '部门名称', index: 'dept', render: 'dept' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal.create(DiscountSaleBookRechargeComponent, { i: { id: record.id, money: record.money, remark: record.remark }, record: record, isEdit: true }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          text: '上传附件',
          iif: (item) => item._auth.edit && item.source_type === 4,
          click: record => {
            this.uploadFile(record.id, record.attach_files, () =>
              this.reload(),
            ).subscribe(() => this.reload());
          },
        },
      ]
    }
  ];

  constructor(private _injector: Injector,
    private _modal: NzModalRef,
    private msg: NzMessageService,
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    this.url = `/discount/sale-dtl/list?sale_discount_id=${this.record.id}&hide=0`
    this.exportUrl = `/discount/sale-dtl/export?sale_discount_id=${this.record.id}`
  }
  recharge(): void {
    this.modal.create(DiscountSaleBookRechargeComponent, { i: { id: 0 }, record: this.record }, { size: 'md' }).subscribe(() => this.reload());
  }

  /**
 * 查看
 * @param {any} data 行数据
 */
  viewPage(data): void {

    switch (data.source_type) {
      case 1:
        this.router.navigate(['/settlement/apply', data.main_id]);
        this._modal.destroy();
        break;
      case 2:
        this.router.navigate(['/settlement-bgz/apply', data.main_id]);
        this._modal.destroy();
        break;
      case 3:
        this.router.navigate(['/marketing/salereq', data.main_id]);
        this._modal.destroy();
        break;
      default:
        this.msg.info('不是有效单号');
        break;
    }
    //     1 两票制结算
    // 2 包干制结算
    // 3 销售申请单
    // this.router.navigate(['/marketing/salereq', data.main_id], { queryParams: this.exportParams });
    //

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
        opid: '68001',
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
}
