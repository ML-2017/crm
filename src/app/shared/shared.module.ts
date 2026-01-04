import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
// delon
import { AlainThemeModule } from '@delon/theme';
import { DelonABCModule } from '@delon/abc';
import { DelonACLModule } from '@delon/acl';
import { DelonFormModule } from '@delon/form';
import { DelonChartModule } from '@delon/chart';
import { DragDropModule } from '@angular/cdk/drag-drop';

// pipe
import { PipeModule } from '../pipe/pipe.module';

// region: third libs
import { NgZorroAntdModule } from 'ng-zorro-antd';
import { CountdownModule } from 'ngx-countdown';
import { SimplemdeModule } from 'ngx-simplemde';
import { NgxTinymceModule } from 'ngx-tinymce';
import { EditorModule } from '@tinymce/tinymce-angular';
const THIRDMODULES = [
  NgZorroAntdModule,
  CountdownModule,
  NgxTinymceModule,
  EditorModule,
  SimplemdeModule,
];
// endregion

import { SVRowDirective } from './components/sv/sv-row.directive';

// tooltip
import { Tooltip } from './components/tooltip/common.tooltip';
import { CustomerTooltip } from './components/tooltip/customer.tooltip';
import { UserTooltip } from './components/tooltip/user.tooltip';
import { GoodsTooltip } from './components/tooltip/goods.tooltip';
import { HospitalTooltip } from './components/tooltip/hospital.tooltip';
import { ChangeTooltip } from './components/tooltip/change.tooltip';

// other
import { SearchComponent } from '@shared/components/search/search.component';
import { IconSelectComponent } from './components/icon-select/icon-select.component';
import { CarouselComponent } from './components/carousel/carousel.component';
import { ViewContainerComponent } from './components/view-container/view-container.component';
import { SelectTableComponent } from './components/select-table/select-table.component';
import { ContentComponent } from './components/select-table/content/content';
import { InputSearchComponent } from './components/input-search/input-search.component';
import { TelephoneComponent } from './components/telephone/telephone.component';
import { CheckSignetComponent } from './components/check-signet/check-signet.component';
import { directiveArr } from '../directive/index';
import { ExportXlsxComponent } from './components/export-xlsx/export-xlsx.component';
import { ImportFileComponent } from './components/import-file/import-file.component';
import { InputEditComponent } from './components/input-edit/input-edit.component';
import { SingleEditComponent } from './components/single-edit/single-edit.component';
import { AdvancedSearchComponent } from './components/advanced-search/advanced-search.component';
import { ViewLayoutComponent } from './components/view-layout/view-layout.component';
import { HeaderLayoutComponent } from './components/view-layout/header-layout.component';
import { LeftLayoutComponent } from './components/view-layout/left-layout.component';
import { RightLayoutComponent } from './components/view-layout/right-layout.component';
import { FooterLayoutComponent } from './components/view-layout/footer-layout.component';
import { SVComponent } from './components/sv/sv.component';
import { IncreaseInputComponent } from './components/increase-input/increase-input.component';
import { FullSpinComponent } from './components/full-spin/full-spin.component';
import { ViewerComponent } from './components/viewer/viewer.component';

// 审批流
import { ApproveFlowWarpComponent } from './components/approve-flow/approve-flow-wrap.component';
import { ApproveFlowComponent } from './components/approve-flow/approve-flow.component';

// st filter
import { DateFilter } from './st-filter/date/date.filter';
import { SearchInputFilter } from './st-filter/search-input/search-input.filter';
import { DeptFilter } from './st-filter/dept/dept.filter';
import { SelectFilter } from './st-filter/select/select.filter';

// prints tpl
import { JbbPrint } from './prints-tpl/js-jbb/jbb.print';
import { KaCostPrint } from './prints-tpl/js-ka-cost/ka-cost.print';
import { TransferHkdkPrint } from './prints-tpl/transfer-khdk/transfer-hkdk.print';
import { TransferHkdkBatchPrint } from './prints-tpl/transfer-khdk-batch/transfer-hkdk-batch.print';
import { TransferYxzkPrint } from './prints-tpl/transfer-yxzk/transfer-yxzk.print';
import { TransferYxfkPrint } from './prints-tpl/transfer-yxfk/transfer-yxfk.print';
import { TransferHkzbzjPrint } from './prints-tpl/transfer-hkzbzj/transfer-hkzbzj.print';
import { TransferBzjzhkPrint } from './prints-tpl/transfer-bzjzhk/transfer-bzjzhk.print';
import { TransferBzjtkPrint } from './prints-tpl/transfer-bzjtk/transfer-bzjtk.print';
import { TransferBzjtkSzPrint } from './prints-tpl/transfer-bzjtk-sz/transfer-bzjtk-sz.print';
import { TransferHkdkCdrkPrint } from './prints-tpl/transfer-khdk-cdrk/transfer-hkdk-cdrk.print';
import { LogisticsTagsPrint } from './prints-tpl/logistics-tags/logistics-tags.print';
import { SalereqSynthesizePrint } from './prints-tpl/salereq-synthesize/salereq-synthesize.print';

//异步导出
import { AsyncExportComponent } from './components/async-export/async-export.component';
// region: your componets & directives
const COMPONENTS = [
  SearchComponent,
  IconSelectComponent,
  CarouselComponent,
  ViewContainerComponent,
  SelectTableComponent,
  ContentComponent,
  InputSearchComponent,
  TelephoneComponent,
  ApproveFlowWarpComponent,
  ApproveFlowComponent,
  CheckSignetComponent,
  ExportXlsxComponent,
  ImportFileComponent,
  InputEditComponent,
  SingleEditComponent,
  AdvancedSearchComponent,
  ViewLayoutComponent,
  HeaderLayoutComponent,
  LeftLayoutComponent,
  RightLayoutComponent,
  FooterLayoutComponent,
  SVComponent,
  IncreaseInputComponent,
  FullSpinComponent,
  ViewerComponent,
  JbbPrint,
  KaCostPrint,
  TransferHkdkPrint,
  TransferHkdkBatchPrint,
  TransferYxzkPrint,
  TransferYxfkPrint,
  TransferHkzbzjPrint,
  TransferBzjzhkPrint,
  TransferBzjtkPrint,
  TransferBzjtkSzPrint,
  TransferHkdkCdrkPrint,
  LogisticsTagsPrint,
  SalereqSynthesizePrint,
  AsyncExportComponent
];

// st filter
const STFILTER = [DateFilter, SearchInputFilter, DeptFilter, SelectFilter];

/** tooltip */
const TOOLTIP = [
  CustomerTooltip,
  UserTooltip,
  GoodsTooltip,
  HospitalTooltip,
  ChangeTooltip,
  Tooltip,
];

const COMPONENTS_NOROUNT = [
  SelectTableComponent,
  ContentComponent,
  ExportXlsxComponent,
  ImportFileComponent,
  InputEditComponent,
  SingleEditComponent,
  AdvancedSearchComponent,
  ViewLayoutComponent,
  HeaderLayoutComponent,
  LeftLayoutComponent,
  RightLayoutComponent,
  FooterLayoutComponent,
  SVComponent,
  IncreaseInputComponent,
  FullSpinComponent,
  ApproveFlowWarpComponent,
  ViewerComponent,
  JbbPrint,
  KaCostPrint,
  TransferHkdkPrint,
  TransferHkdkBatchPrint,
  TransferYxzkPrint,
  TransferYxfkPrint,
  TransferHkzbzjPrint,
  TransferBzjzhkPrint,
  TransferBzjtkPrint,
  TransferBzjtkSzPrint,
  TransferHkdkCdrkPrint,
  LogisticsTagsPrint,
  SalereqSynthesizePrint,
  AsyncExportComponent
];
const DIRECTIVES = [SVRowDirective, ...directiveArr];
// endregion

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ReactiveFormsModule,
    DelonChartModule,
    AlainThemeModule.forChild(),
    DelonABCModule,
    DelonACLModule,
    DelonFormModule,
    PipeModule,
    DragDropModule,
    // NgxEchartsModule,
    // third libs
    ...THIRDMODULES,
  ],
  declarations: [
    // your components
    ...COMPONENTS,
    ...DIRECTIVES,
    ...TOOLTIP,
    ...STFILTER,
  ],
  entryComponents: [...COMPONENTS_NOROUNT],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    DelonChartModule,
    RouterModule,
    AlainThemeModule,
    DelonABCModule,
    DelonACLModule,
    DelonFormModule,
    PipeModule,
    DragDropModule,
    // third libs
    ...THIRDMODULES,
    // your components
    ...COMPONENTS,
    ...DIRECTIVES,
    ...TOOLTIP,
    ...STFILTER,
  ],
})
export class SharedModule { }
