import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-basis-attach-file',
  templateUrl: './attach-file.component.html',
})
export class BasisAttachFileComponent extends TableBasis implements OnInit {
  url: string = '/attach/list';
  searchSchema: SFSchema = {
    properties: {
      file_name: {
        type: 'string',
        title: '名称',
        ui: {
          placeholder: '请输入名称',
        },
      }
    }
  };
  columns: STColumn[] = [
    { title: '#', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: '#', sort: {default: 'descend'}, index: 'id', width: '60px', fixed: 'left' },
    { title: '模块ID', index: 'op_id' },
    { title: '主键ID', index: 'pk_id' },
    { title: '文件名称', index: 'file_name' },
    { title: '文件大小', index: 'file_size' },
    { title: '创建人', render: 'creator' },
    { title: '创建时间', sort: true, index: 'created_at' },
  ];

  constructor( 
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit() { }

}
