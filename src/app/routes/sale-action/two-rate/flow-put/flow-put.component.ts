import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { FormBuilder, FormGroup } from '@angular/forms';
import { twoRateService } from '../../../../service/two-rate.service';
import { BaseForm } from '../../../base-form';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { transformUploadFile } from '../../../../utils/utils-function';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { deepGet } from '@delon/util';
import {
  ModalHelper,
} from '@delon/theme';
@Component({
  selector: 'sale-action-two-rate-flow-put',
  templateUrl: './flow-put.component.html',
  styles: [
    `
      .months {
        margin-top: 20px;
      }
      .months th {
        text-align: center;
      }
      .months td {
        text-align: center;
        padding: 0px !important;
      }
      ::ng-deep .months .ant-input-number-handler-wrap {
        display: none !important;
      }
      ::ng-deep .months .ant-input-number {
        border: none;
        background-color: transparent;
      }
      ::ng-deep .months .ant-input-number .ant-input-number-input {
        text-align: center;
      }
      .flex {
        display: flex;
        align-items: center;
      }
    `,
  ],
})
export class SaleActionTwoRateFlowPutComponent extends BaseForm
  implements OnInit {
  record: any = {};
  validateForm: FormGroup;
  i: any;
  /** 月数据下标 */
  idx: number = 0
  /** 月份字段 */
  monthFields: string[] = [
    'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12'
  ];
  attach_files: any[] = [];
  /** 月份数据 */
  month_data: any[] = this.initMonthData;
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  constructor(
    private modal: NzModalRef,
    private _modalHelper: ModalHelper,
    private fb: FormBuilder,
    private _twoRateService: twoRateService,
    private _injector: Injector,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({});
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.viewTwoRateTb(true);
    }
  }

  viewTwoRateTb(isUpdateMonthData: Boolean): void {
    this._twoRateService.viewTwoRateTb(this.record.id).subscribe((res) => {
      if (res.code === 0) {
        let data = res.data
        this.attach_files = data.attach_files;
        if (isUpdateMonthData) {
          this.month_data = [
            {
              m1: data.m1,
              m2: data.m2,
              m3: data.m3,
              m4: data.m4,
              m5: data.m5,
              m6: data.m6,
              m7: data.m7,
              m8: data.m8,
              m9: data.m9,
              m10: data.m10,
              m11: data.m11,
              m12: data.m12,
            },
          ];
        }
        this.i = res.data
      }
    });
  }
  getExtension(filelink: string): string {
    if (typeof filelink !== 'string') return null;
    let ext = null;
    const i = filelink.lastIndexOf('.');
    if (i > -1) {
      ext = filelink.substring(i);
    }
    return ext.toLowerCase();
  }

  isImg(filename: string): boolean {
    const imgExt = ['.png', '.jpg', '.jpge', '.bmp', '.gif', '.tif'],
      ext = this.getExtension(filename);
    return imgExt.includes(ext) ? true : false;
  }
  /**
   * 查看协议附件
   * @param {any[]} files 附件列表
   */
  viewAttach(files: any[], i, file: any): void {
    this.initImagesIndex = i;
    this.imagesList = files
      .map(m => {
        return this.isImg(m.file_name)
          ? { title: m.file_name, src: m.show_path }
          : null;
      })
      .filter(v => !!v);
    if (files.length != this.imagesList.length) {
      const matchedFile = this.imagesList.findIndex(
        img => img.title === file.file_name,
      );
      this.initImagesIndex = matchedFile !== -1 ? matchedFile : 0; // 如果没有找到，默认赋值为0
    }
  }

  /** 上传附件 */
  upload(): void {
    const f = transformUploadFile(deepGet(this.i, 'attach_files'));
    this._modalHelper
      .createStatic(
        AttachUploadComponent,
        {
          pkid: deepGet(this.i, 'id'),
          opid: '140003',
          fileLists: f /*, fileType: 'image/png,image/jpeg,image/bmp'*/,
          removeCallback: () => {
            this.viewTwoRateTb(false)
          },
        },
        { size: 'md' },
      )
      .subscribe(() => {
        this.viewTwoRateTb(false)
      });
  }


  /** 当退出浏览附件时 */
  viewerHide(): void {
    this.imagesList = [];
  }

  /**
 * 初始月份数据
 * @return {any[]}
 */
  get initMonthData(): any[] {
    return [
      {
        m1: 0,
        m2: 0,
        m3: 0,
        m4: 0,
        m5: 0,
        m6: 0,
        m7: 0,
        m8: 0,
        m9: 0,
        m10: 0,
        m11: 0,
        m12: 0,
      },
    ];
  }

  /**
   * 月份控件输入值格式化
   * @param {number} value
   */
  monthFormatter(value: number | ''): number {
    return value !== '' ? parseInt(String(value)) : 0;
  }

  /**
   * 数值改变时回调
   */
  monthModelChange(value, field, idx): void {
    this.month_data[idx][field] = this.monthFormatter(value);
  }

  /**
   * 提交表单
   */
  submitForm(): void {
    this._twoRateService
      .editTwoRateTb(this.record.id, this.month_data[0])
      .subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
  }

  /**
   * 重置表单
   * @param {MouseEvent} e
   */
  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.month_data = this.initMonthData;
    this.validateForm.reset();
  }
}
