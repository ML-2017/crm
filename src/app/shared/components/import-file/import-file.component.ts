import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  TemplateRef,
  ElementRef,
  ViewChild
} from '@angular/core';
import {
  NzModalRef,
  UploadFile,
  UploadChangeParam,
} from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { ErrorService } from '../../../service/error.service';
import { ResponseData } from '../../../interface/basis.interface';
import { resultParams, resultData } from './import.interface';
import { NzModalService } from 'ng-zorro-antd';

@Component({
  selector: 'fs-import-file',
  templateUrl: './import-file.component.html',
  styleUrls: ['./import-file.component.less'],
  host: {
    '[class.import-file]': 'true',
  },
})
export class ImportFileComponent implements OnInit {
  /** 类型 */
  @Input() type: string;
  /** 标题 */
  @Input() title: string;
  /** 上传地址 */
  @Input() url: string;
  /** 下载模板地址 */
  @Input() tempUrl: string;
  /** 下载导入模板名称 */
  @Input() fileName: string = '下载模版';
  /** 上传参数 */
  @Input() uploadParams: Object = {};
  /** 下载参数 */
  @Input() tempParams: object = { otherdata: 1, time: new Date() };
  /** 接受上传文件类型 */
  @Input() accept: string =
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel';
  /** 限制文件类型 */
  @Input() fileType: string;
  /** 上传数量 */
  @Input() limit: number = 1;
  /** 限制文件大小 */
  @Input() size: number = 0;
  /** 是否支持多选文件 */
  @Input() multiple: boolean = false;
  /** 发到后台的文件参数名 */
  @Input() name: string = 'file';
  /** 额外插入内容模板 */
  @Input() extraContentTpl: TemplateRef<ElementRef>;
  /** 上传文件改变时的状态 */
  @Output() change: EventEmitter<UploadChangeParam> = new EventEmitter();
  /** 是否显示失败弹窗参数 */
  @Input() showResult: boolean = false;
  /** 失败弹窗参数*/
  @Input() resultParams: resultParams;
  /** 文件列表 */
  fileList: UploadFile[] = [];
  /** 加载 */
  uploading: boolean;
  /** 结果数据 */
  resultData: resultData = null;
  /** 结果下载参数 */
  exportParams: {};
  /** 结果下载地址 */
  exportUrl: string = '';
  @ViewChild('importResultTpl', { static: true }) importResultTpl: TemplateRef<any>;
  constructor(
    private _modal: NzModalRef,
    private _http: _HttpClient,
    private _errorService: ErrorService,
    private modal: NzModalService
  ) { }

  ngOnInit(): void { }

  /**
   * 上传之前的回调
   */
  beforeUpload = (file: UploadFile): boolean => {
    this.fileList = this.fileList.concat(file);
    return false;
  };

  /** 开始上传文件 */
  startUpload(): void {
    const formData = new FormData();
    this.fileList.forEach((file: any) => {
      formData.append(this.name, file);
    });
    Object.keys(this.uploadParams).forEach(key => {
      if (typeof this.uploadParams[key] === 'function') {
        formData.append(key, this.uploadParams[key]());
      } else {
        formData.append(key, this.uploadParams[key]);
      }
    });
    this.uploading = true;
    this._http.post(this.url, formData).subscribe(
      (res: ResponseData) => {
        if (res.code === 10002) {
          this.fileList = [];
        } else if (res.code === 0) {
          if (this.showResult) {
            this.resultData = res.data;
            if (res.data.url) {
              this.exportUrl = res.data.url;
            } else {
              this.exportUrl = `${this.resultParams.url}${res.data.token}`;
            }
            this.modal.confirm({
              nzTitle: '导入结果',
              nzIconType: 'ordered-list',
              nzWidth: 380,
              nzBodyStyle: {
                padding: '20px',
              },
              nzContent: this.importResultTpl,
              nzOkText: '关闭',
              nzOkType: '',
              nzCancelText: null,
              nzKeyboard: false,
              nzOnOk: () => {
                this.close()
              },
              nzOnCancel: () => { }
            });
          } else {
            this._modal.close(true);
          }
        }
      },
      error => {
        this._errorService.message.error(error);
      },
      () => {
        this.uploading = false;
      },
    );
  }

  /**
   * 上传文件改变时的状态
   * @param {UploadChangeParam} UploadChangeParam
   */
  changeCallback(param: UploadChangeParam): void {
    this.change.emit(param);
  }

  close(): void {
    if (this.showResult) this._modal.close(true);
    this._modal.destroy();
  }

  /**下载失败文件 */
  downloadFail(url) {
    window.location.href = url
  }

}
