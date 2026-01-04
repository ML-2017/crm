import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { Observable } from 'rxjs';
import { isEmpty, first } from 'lodash';
import {
  transformUploadFile,
} from '../../../../utils/utils-function';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { TableBasis } from '../../../table-basis';
import { MarketingShipAddressEditComponent } from '../edit/edit.component';
import { SalereqService } from '../../../../service/salereq.service';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { ACLService } from '@delon/acl';
@Component({
  selector: 'app-marketing-ship-address-list',
  templateUrl: './list.component.html',
})
export class MarketingShipAddressListComponent extends TableBasis implements OnInit {
  url: string = '/uf/company/address/request/list';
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
      'flow_process[]': {
        type: 'string',
        title: '状态',
        enum: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id === 24).map((m) => {
          return { label: m.name, value: m.id };
        }),
        ui: {
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
          placeholder: '请选择状态',
        }
      },
      company_name: {
        type: 'string',
        title: '配送公司',
        ui: {
          placeholder: '请输入配送公司',
        },
      },
      type: {
        type: 'string',
        title: '地址类型',
        enum: this.cacheService.getNone('ddl')['DELIVERY_COMPANY_ADDRESS_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择地址类型',
        }
      },
      address: {
        type: 'string',
        title: '收货地址',
        ui: {
          placeholder: '请输入收货地址',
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
      width: '60px',
      fixed: 'left',
    },
    {
      title: '状态',
      index: 'flow_status',
      render: 'flow_status',
      filter: {
        key: 'flow_process',
        menus: this.cacheService
          .getNone<any[]>('flow_process')
          .filter(v => v.flow_id == 24)
          .map(m => {
            return { text: m.name, value: m.id };
          }),
        multiple: true,
      },
    },
    {
      title: '附件',
      index: 'attach',
      render: 'attach',
      fixed: 'left',
      width: 80,
    },
    { title: '申请时间', index: 'apply_time', type: 'date', dateFormat: 'YYYY-MM-DD' },
    {
      title: '商业配送公司', index: 'delivery_company.name',
      type: 'link',
      click: (record: STData) => {
        this.router.navigate(['/main-data/business-manage',], { queryParams: { id: record.delivery_company_id, pi: 1 } });
      }
    },
    { title: '地址类型', index: 'type_text' },
    { title: '收货地址', render: 'address' },
    { title: '申请原因', render: 'remark' },
    { title: '创建人', index: 'creator.name' },
    { title: '创建部门', index: 'creator.dept_name' },
    { title: '更新时间', index: 'update_time', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm' },
    {
      title: '操作',
      fixed: 'right',
      className: 'text-center text-nowrap',
      width: '0px',
      acl: {
        ability: ['company_address_request.add']
      },
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal
              .createStatic(MarketingShipAddressEditComponent, { record: record }, { size: 'md' })
              .subscribe(() => this.st.reload());
          }
        },
        {
          text: '上传附件',
          iif: (item) => item._auth.edit,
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
    private _salereqService: SalereqService,
    private _injector: Injector,
    private _aclService: ACLService,
  ) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.idx) {
        this.tabIndex = params.idx;
        this.listQueryParams['me_check'] = params.idx;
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
  add() {
    this.modal
      .createStatic(MarketingShipAddressEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._salereqService.removeDeliveryAddress(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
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
        opid: '69002',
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

  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    this.modal
      .createStatic(
        ApproveFlowWarpComponent,
        { flowId: 24, data: rowData },
        { size: 480 },
      )
      .subscribe(() => this.reload());
  }

}
