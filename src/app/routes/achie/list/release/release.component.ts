import { Component, Injector, OnInit } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { BaseForm } from 'app/routes/base-form';
import { ViewBasis } from 'app/routes/view-basis';
import { NzModalRef } from 'ng-zorro-antd';
import { ScrollService, ModalHelper, ModalHelperOptions, DrawerHelper, SettingsService } from '@delon/theme';
import { ImportFileComponent } from '@shared/components/import-file/import-file.component';



@Component({
  selector: 'app-achie-list-release',
  templateUrl: './release.component.html',
})
export class AchieListReleaseComponent extends BaseForm implements OnInit {

  constructor(
    private _injector: Injector,
    private modal: ModalHelper,
  ) {
    super(_injector);
  }

  ngOnInit() { }


  /** 导入 */
  importFile(): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '下达业绩指标',
        tempUrl: '/cabin/index_release/downloadTpl',
        fileName: '下达业绩指标配置模板',
        url: '/cabin/index_release/import'
      }, { size: 'sm' }).subscribe(() => {
      });
  }
}
