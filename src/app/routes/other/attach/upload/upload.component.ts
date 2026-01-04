import { Component, OnInit } from '@angular/core';
import { NzModalRef, UploadFile } from 'ng-zorro-antd';
import { AttachService } from '../../../../service/attach.service';
@Component({
  selector: 'app-attach-upload',
  templateUrl: './upload.component.html',
})
export class AttachUploadComponent implements OnInit {
  record: any = {};
  /** 限制上传大小, 默认20MB */
  size: number = 20;
  /** 对应记录的ID */
  pkid: string = null;
  /** 对应模块ID */
  opid: string = null;
  /** 标题 */
  title: string = '附件上传';
  /** 限制上传文件类型 */
  fileType: string;
  /** 上传文件列表 */
  fileLists: UploadFile[] = [];
  /** 新选择的附件 */
  newFileLists: UploadFile[] = [];
  /** 删除时的回调 */
  removeCallback: () => void;


  constructor(
    private modal: NzModalRef,
    public _attachService: AttachService,
  ) { }

  ngOnInit(): void {
    this.newFileLists = this.fileLists.filter(f => f.id == undefined);
  }

  /**
   * 上传文件前的钩子
   * @param {UploadFile} file 
   * @param {UploadFile[]} fileList
   */
  beforeUpload = (file: UploadFile): boolean => {
    this.fileLists = this.fileLists.concat(file);
    this.newFileLists = this.newFileLists.concat(file);
    return false;
  };

  /**
   * 删除
   * @param {UploadFile} file 
   */
  removeFile = (file: UploadFile): boolean => {
    let bool: boolean = true;
    if (file.id) {
      this._attachService.remove([file.id]).subscribe((res) => {
        if (res.code === 0) {
          bool = true;
          if (typeof this.removeCallback == 'function') {
            this.removeCallback();
          }
        } else {
          bool = false;
        }
      });
    }
    return bool;
  }

  /**
   * 上传文件
   */
  handleUpload(): void {
    this.fileLists.filter(f => f.id == undefined).forEach((file: any) => {
      let formData = new FormData();
      formData.append('file', file);
      formData.append('file_name', file.name);
      formData.append('op_id', this.opid);
      formData.append('pk_id', this.pkid);
      this._attachService.upload(formData).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    });
  }

  close() {
    this.modal.destroy();
  }
}
