import { Component, OnInit } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';

@Component({
  selector: 'app-other-article-view',
  templateUrl: './view.component.html',
})
export class OtherArticleViewComponent implements OnInit {
  record: any = {};
  i: any;

  constructor(
    private modal: NzModalRef
  ) { }

  ngOnInit(): void {}

  close() {
    this.modal.destroy();
  }
}
