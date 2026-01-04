import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { BoardsRoutingModule } from './boards-routing.module';
import { KernelBoardComponent } from './kernel/kernel.board';
import { DeptBoardComponent } from './dept/dept.board';
import { DeptProductBoardComponent } from './dept-product/dept-product.board';
import { WeightProductBoardComponent } from './weight-product/weight-product.board';
import { ProductBoardComponent } from './product/product.board';
import { MapCardComponent } from './component/map-card/map-card.component';
import { MapChartComponent } from './component/map-chart/map-chart.component';
import { BarChartScoreComponent } from './component/charts/bar-chart-score/bar-chart-score.component';
import { BarChartRankComponent } from './component/charts/bar-chart-rank/bar-chart-rank.component';
import { BarChartMoneyComponent } from './component/charts/bar-chart-money/bar-chart-money.component';
import { PieChartAnimatComponent } from './component/charts/pie-chart-animat/pie-chart-animat.component';
import { PartBoxComponent } from './component/part-box/part-box.component';
import { TimeBoxComponent } from './component/time-box/time-box.component';
import { BoardsMenuComponent } from './component/menu/menu.component';
import { BoardsKeyProductComponent } from './component/boards-key-product/boards-key-product.component';
import { BoardsRankComponent } from './component/boards-rank/boards-rank.component';
import { LineChartComponent } from './component/charts/line-chart/line-chart.component';
import { ScalePageComponent } from './component/scale-page/scale-page.component';
import { GaugeChartComponent } from './component/charts/gauge-chart/gauge-chart.component';
import { PureMarketBoardComponent } from './pure-market/pure-market.board';
import { AmountScoreComponent } from './pure-market/amount-score/amount-score.component';
import { SellTendencyComponent } from './pure-market/sell-tendency/sell-tendency.component';
import { SellProportionComponent } from './pure-market/sell-proportion/sell-proportion.component';
import { DevExponentComponent } from './component/dev-exponent/dev-exponent.component';
import { DevExponentChartComponent } from './component/dev-exponent-chart/dev-exponent-chart.component';
import { TargetFinishStatusComponent } from './pure-market/target-finish-status/target-finish-status.component';
import { GoodsSalesVolumeComponent } from './pure-market/goods-sales-volume/goods-sales-volume.component';
import { ProvinceRankComponent } from './pure-market/province-rank/province-rank.component';
import { VisitMarketBoardComponent } from './visit-market/visit-market.board';
import { TodayVisitComponent } from './visit-market/today-visit/today-visit.component';
import { OnLineDataComponent } from './visit-market/on-line-data/on-line-data.component';
import { CurrentDataComponent } from './visit-market/current-data/current-data.component';
import { DeptPlanComponent } from './visit-market/dept-plan/dept-plan.component';
import { SaleDataComponent } from './visit-market/sale-data/sale-data.component';
import { SaleProductComponent } from './visit-market/sale-product/sale-product.component';
import { TodayOrderDataComponent } from './visit-market/today-order-data/today-order-data.component';
import { ProvinceRankMapComponent } from './component/province-rank-map/province-rank-map.component';
//中心驾驶舱 -> 指标分数完成情况
import { BoardsKernelScoreComponent } from './kernel/score/score.component';
//中心驾驶舱 -> 目标金额完成情况
import { BoardsKernelMoneyComponent } from './kernel/money/money.component';

//重点产品驾驶舱 -> 销量占比
import { BoardsWeightProductSalePercentComponent } from './weight-product/sale-percent/sale-percent.component';
//重点产品驾驶舱 -> 部门销量分布
import { BoardsWeightProductSaleDepartmentComponent } from './weight-product/sale-department/sale-department.component';

//部门驾驶舱 -> 指标分数完成情况
import { BoardsDeptScoreComponent } from './dept/score/score.component';
//部门驾驶舱 -> 目标金额完成情况
import { BoardsDeptMoneyComponent } from './dept/money/money.component';

//部门重点产品驾驶舱 -> 销量占比
import { BoardsDeptProductSalePercentComponent } from './dept-product/sale-percent/sale-percent.component';
//部门重点产品驾驶舱 -> 部门销量分布
import { BoardsDeptProductSaleDepartmentComponent } from './dept-product/sale-department/sale-department.component';

//产品驾驶舱 -> 指标占比
import { BoardsProductSalePercentComponent } from './product/sale-percent/sale-percent.component';
//产品驾驶舱 -> 销售趋势
import { BoardsProductSaleLineComponent } from './product/sale-line/sale-line.component';
//产品驾驶舱 -> 销售部门分布
import { BoardsProductSaleDepartmentComponent } from './product/sale-department/sale-department.component';
//产品驾驶舱 -> 销售配送
import { BoardsProductSaleDistributionComponent } from './product/sale-distribution/sale-distribution.component';
//产品驾驶舱 -> 销售情况产品分数
import { BoardsProductSaleRateComponent } from './product/sale-rate/sale-rate.component';

const COMPONENTS = [
  KernelBoardComponent,
  DeptBoardComponent,
  DeptProductBoardComponent,
  WeightProductBoardComponent,
  ProductBoardComponent,
  MapCardComponent,
  MapChartComponent,
  PieChartAnimatComponent,
  BarChartMoneyComponent,
  BarChartScoreComponent,
  BarChartRankComponent,
  PartBoxComponent,
  TimeBoxComponent,
  BoardsMenuComponent,
  BoardsKeyProductComponent,
  BoardsRankComponent,
  LineChartComponent,
  ScalePageComponent,
  GaugeChartComponent,
  AmountScoreComponent,
  SellTendencyComponent,
  SellProportionComponent,
  DevExponentComponent,
  DevExponentChartComponent,
  TargetFinishStatusComponent,
  GoodsSalesVolumeComponent,
  ProvinceRankComponent,
  VisitMarketBoardComponent,
  TodayVisitComponent,
  OnLineDataComponent,
  CurrentDataComponent,
  DeptPlanComponent,
  SaleDataComponent,
  SaleProductComponent,
  TodayOrderDataComponent,
  ProvinceRankMapComponent,
  // 中心驾驶舱
  BoardsKernelScoreComponent,
  BoardsKernelMoneyComponent,
  //重点产品驾驶舱
  BoardsWeightProductSalePercentComponent,
  BoardsWeightProductSaleDepartmentComponent,
  //部门驾驶舱
  BoardsDeptScoreComponent,
  BoardsDeptMoneyComponent,
  //部门重点产品驾驶舱
  BoardsDeptProductSalePercentComponent,
  BoardsDeptProductSaleDepartmentComponent,
  //产品驾驶舱
  BoardsProductSalePercentComponent,
  BoardsProductSaleLineComponent,
  BoardsProductSaleDepartmentComponent,
  BoardsProductSaleDistributionComponent,
  BoardsProductSaleRateComponent,

  //数字化营销-纯销看板
  PureMarketBoardComponent,
];
const COMPONENTS_NOROUNT = [
  MapCardComponent,
  MapChartComponent,
  BarChartScoreComponent,
  BarChartRankComponent,
  PieChartAnimatComponent,
  BarChartMoneyComponent,
  PartBoxComponent,
  TimeBoxComponent,
  BoardsMenuComponent,
  BoardsKeyProductComponent,
  BoardsRankComponent,
  LineChartComponent,
  ScalePageComponent,
  GaugeChartComponent,
  AmountScoreComponent,
  SellTendencyComponent,
  SellProportionComponent,
  DevExponentComponent,
  DevExponentChartComponent,
  TargetFinishStatusComponent,
  GoodsSalesVolumeComponent,
  ProvinceRankComponent,

  // 中心驾驶舱
  BoardsKernelScoreComponent,
  BoardsKernelMoneyComponent,
  //重点产品驾驶舱
  BoardsWeightProductSalePercentComponent,
  BoardsWeightProductSaleDepartmentComponent,
  //部门驾驶舱
  BoardsDeptScoreComponent,
  BoardsDeptMoneyComponent,
  //部门重点产品驾驶舱
  BoardsDeptProductSalePercentComponent,
  BoardsDeptProductSaleDepartmentComponent,
  //产品驾驶舱
  BoardsProductSalePercentComponent,
  BoardsProductSaleLineComponent,
  BoardsProductSaleDepartmentComponent,
  BoardsProductSaleDistributionComponent,
  BoardsProductSaleRateComponent,
  TodayOrderDataComponent,
  TodayVisitComponent
];

@NgModule({
  imports: [SharedModule, BoardsRoutingModule],
  declarations: [...COMPONENTS, ...COMPONENTS_NOROUNT],
  entryComponents: COMPONENTS_NOROUNT,
})
export class BoardsModule { }
