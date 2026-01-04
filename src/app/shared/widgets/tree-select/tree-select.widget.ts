import { Component, OnInit, ViewChild } from '@angular/core';
import { ControlWidget, SFSchemaEnum, SFValue } from '@delon/form';
import { ArrayService } from '@delon/util';
import { toBool, getData } from '../../../utils/utils';
import { NzFormatEmitEvent, NzTreeSelectComponent } from 'ng-zorro-antd';

@Component({
  selector: 'fs-tree-select',
  templateUrl: './tree-select.widget.html',
  styleUrls: ['./tree-select.widget.less'],
})
export class TreeSelectWidget extends ControlWidget implements OnInit {
  /* 用于注册小部件 KEY 值 */
  static readonly KEY = 'fs-tree-select';
  @ViewChild('comp', {static: true}) comp: NzTreeSelectComponent;
  i: any;
  data: SFSchemaEnum[] = [];

  ngOnInit(): void {
    const { ui } = this;
    this.i = {
      allowClear: ui.allowClear,
      showSearch: toBool(ui.showSearch, false),
      dropdownMatchSelectWidth: toBool(ui.dropdownMatchSelectWidth, true),
      multiple: toBool(ui.multiple, false),
      checkable: toBool(ui.checkable, false),
      showExpand: toBool(ui.showExpand, true),
      showLine: toBool(ui.showLine, false),
      asyncData: typeof ui.expandChange === 'function',
      defaultExpandAll: toBool(ui.defaultExpandAll, false),
      defaultExpandedKeys: ui.defaultExpandedKeys || [],
      displayWith: ui.displayWith || ((node: any) => node.title),
    };
  }

  reset(value: SFValue) {
    getData(this.schema, this.ui, value).subscribe(list => {
      this.data = list;
      this.detectChanges();
    });
  }

  change(value: string[] | string) {
    // 改写值，始终获取所选择的项key
    value = this.injector.get(ArrayService).treeToArr(this.comp.getCheckedNodeList()).map(m=>m.key);
    if (this.ui.change) this.ui.change(value);
    this.setValue(value);
  }

  expandChange(e: NzFormatEmitEvent) {
    const { ui } = this;
    if (typeof ui.expandChange !== 'function') return;
    ui.expandChange(e).subscribe(res => {
      e.node!.clearChildren();
      e.node!.addChildren(res);
      this.detectChanges();
    });
  }
}
