import { Component, OnInit, Injector } from '@angular/core';
import { MenuService } from '@delon/theme';
import { ACLService } from '@delon/acl';
import { DomSanitizer } from '@angular/platform-browser';
import { DataSendService } from '../../service/data-send.service';

@Component({
  selector: 'app-sales-analysis',
  templateUrl: './sales-analysis.component.html',
  styleUrls: ['./sales-analysis.less'],
})
export class SalesAnalysisComponent implements OnInit {

  constructor(
    private _menuService: MenuService,
    private _aclService: ACLService,
    private _sanitizer: DomSanitizer,
    private baseInjector: Injector,
    private dataSend: DataSendService
  ) {
  }

  ngOnInit(): void {
    // 通知主列表更新
    this.dataSend.notify('yingxiReq');
  }
}
