import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, UploadFile } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { of } from 'rxjs';
import { AttachService } from '../../../../service/attach.service';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-other-attach-edit',
  templateUrl: './edit.component.html',
})
export class OtherAttachEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 附件 */
  fileList: UploadFile[];
  schema: SFSchema = {
    properties: {
      op_id : { type: 'string', title: '类型' },
      file: { type: 'string', title: '姓名', maxLength: 15 },
    },
    required: ['op_id', 'file'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $op_id : {
      widget: 'select',
      placeholder: '请选择附件类型',
      asyncData:() => {
        let attachType = this.cacheService.getNone('attach');
        return of(
          Object.keys(attachType).map((m) => {
            return {label: attachType[m].title, value: attachType[m].key};
          })
        );
      }
    },
    $file: {
      widget: 'upload',
      placeholder: '请选择上传文件',
      beforeUpload: (file: UploadFile, fileList: UploadFile[]) => {
        this.fileList = fileList;
        return false;
      }
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _attachService: AttachService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {}

  save(value: any) {
    this._attachService.upload(value).subscribe(res => {
      if(res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
