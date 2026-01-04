import { Directive, Host, Injectable, Input, OnInit, TemplateRef } from '@angular/core';
import { SVColumn } from '../../../interface/component/sv.interface';

@Injectable()
export class SVRowSource {
  private titles: { [key: string]: TemplateRef<void> } = {};
  private rows: { [key: string]: TemplateRef<void> } = {};

  add(type: string, path: string, ref: TemplateRef<void>) {
    this[type === 'title' ? 'titles' : 'rows'][path] = ref;
  }

  getTitle(path: string) {
    return this.titles[path];
  }

  getRow(path: string) {
    return this.rows[path];
  }
}

@Directive({ selector: '[sv-row]' })
export class SVRowDirective implements OnInit {
  @Input('sv-row')
  id: string;

  @Input()
  type: 'title';

  constructor(private ref: TemplateRef<void>, @Host() private source: SVRowSource) {}

  ngOnInit(): void {
    this.source.add(this.type, this.id, this.ref);
  }
}

@Injectable()
export class SVColumnSource {
  constructor(
    @Host() private rowSource: SVRowSource,
  ) {}

  private restoreRender(item: SVColumn) {
    if (item.renderTitle) {
      item.__renderTitle = this.rowSource.getTitle(item.renderTitle);
    }
    if (item.render) {
      item.__render = this.rowSource.getRow(item.render);
    }
  }


  restoreAllRender(columns: SVColumn[]) {
    columns.forEach(i => this.restoreRender(i));
  }
}
