import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { AttachService } from '../../../../service/attach.service';
import { OtherAttachEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-other-attach-list',
  templateUrl: './list.component.html',
})
export class OtherAttachListComponent extends TableBasis implements OnInit {
  url: string = '/attach/list';
  /** 附件类型选项 */
  attachType: any = this.cacheService.getNone('attach');
  searchSchema: SFSchema = {
    properties: {
      no: {
        type: 'string',
        title: '编号'
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', sort: {default: 'descend'},  index: 'id', width: '100px' },
    { title: '文件', type: 'img', width: '120px', index: 'show_path' },
    { title: '附件所属表主键', index: 'pk_id', width: '150px' },
    { title: '模块ID', index: 'op_id', width: '100px' },
    { 
      title: '文件大小', 
      index: 'file_size', 
      width: '120px',
      format: (item) => {
        return `${(item.file_size / 1024).toFixed(2)} KB`
      } 
    },
    { title: '类型', index: 'type_name', width: '100px',  
      filter: {
        key: 'op_id',
        menus: Object.keys(this.attachType).map((m)=> {
          return {text: this.attachType[m].title, value: this.attachType[m].key};
        }),
        multiple: false,
      }
    },
    { title: '创建人', render: 'creator', width: '100px' },
    { title: '更新人', render: 'updater', width: '100px' },
    { title: '创建时间', sort: true, type: 'date', index: 'created_at', width: '150px' },
    { title: '更新时间', sort: true, type: 'date', index: 'updated_at', width: '150px' },
    { title: '操作', fixed: 'right', width: '140px', render: 'buttons' },
  ];

  constructor(
    private _injector: Injector,
    private _attachService: AttachService) {
    super(_injector);
  }

  ngOnInit(): void {}

  /** 上传附件 */
  upload() {
    this.modal
      .createStatic(OtherAttachEditComponent, { i: { id: 0 } }, {size: 'md'})
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove() {
    let ids: number[] = this.getRowCheckIds();
    this._attachService.remove(ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
      }
    });
  }
}
