import { SVColumn } from '../../../../interface/component/sv.interface';

/** 单号 */
const numColumns: SVColumn[] = [
  { title: '销售申请单', index: 'sale_request_id', render: 'sale_request_id' },
  { title: '发货单退货记录', index: 'fhd.cdefine11' },
  { title: 'JS价', index: 'sale_request_dtl.deal_price' },
  { title: 'ERP发货单', index: 'uf_dl_code', render: 'uf_dl_code' },
  { title: 'ERP发货单行号', index: 'uf_dl_auto_id' },
  { title: '核销日期', index: 'fhd.hx_time' },
  { title: '备案表编号', index: 'sale_record_dtl_id', render: 'saleRecordDtl' },
  { title: '协议表编号', index: 'agreement_id', render: 'agreement' }
];

/** 货品信息 */
const goodsColumns: SVColumn[] = [
  { title: 'ID', index: 'goods.id' },
  { title: '名称', index: 'goods.name' },
  { title: '规格', index: 'goods.type' },
  { title: '单位', index: 'goods.unit' },
  { title: '批号', index: 'cbatch' },
];

/** JS(结算) */
const JSColumns: SVColumn[] = [
  { title: '商业采购价', index: 'cg_price' },
  { title: '推广供价', index: 'tg_price', render: 'tgPrice' },
  { title: 'JS类型', index: 'js_type_name' },
  { title: 'JS级别', index: 'js_level_name' },
  { title: '发货方式', index: 'fh_type_name', render: 'fh_type' },
  { title: '一级JS', index: 'fhd.js_total_1', render: 'jsTotal1' },
  { title: '二级JS', index: 'fhd.js_total_2', render: 'jsTotal2' },
  { title: 'JS分值', index: 'score', render: 'score' },
  { title: '电汇可结', index: 'dh_quantity_kj' },
  { title: '承兑可结', index: 'cd_quantity_kj' },
  { title: '杂费', index: 'fee_amount' },
];

/** 发货单信息 */
const invoiceColumns: SVColumn[] = [
  { title: '付款方式', index: 'sale_request.payment_type_name' },
  { title: '发货数量', index: 'fhd_iquantity' },
  { title: '应结分值', index: 'fhd.accrued_score_all' },
  { title: '报价', index: 'fhd_iquotedprice' },
  { title: '含税单价', index: 'fhd_itaxunitprice' },
  { title: '折扣额', index: 'fhd_idiscount' },
  { title: '赠送数量', index: 'fhd_zssl' },
  { title: '税率', index: 'fhd_itaxrate', unit: '%' },
  { title: '客户', index: 'fhd.ccusname', render: 'fhd' },
  { title: '价税合计', index: 'fhd.isum' },
  { title: '核销金额', index: 'fhd.hx_money' },
];

/** 承兑 */
const honorColumns: SVColumn[] = [
  { title: '金额', index: 'cd_amount' },
  { title: '数量', index: 'cd_quantity' },
  { title: '扣点', index: 'cd_kd' },
  { title: 'JS', index: 'js_cd_amount' },
];

/** 电汇 */
const telegraphicColumns: SVColumn[] = [
  { title: '金额', index: 'dh_amount' },
  { title: '数量', index: 'dh_quantity' },
  { title: '扣点', index: 'dh_kd' },
  { title: 'JS', index: 'js_dh_amount' },
];

/** 票折 */
const discountColumns: SVColumn[] = [
  { title: '价格从', index: 'price_from' },
  { title: '价格至', index: 'price_to' },
  { title: '票折金额', index: 'jsl_discount' },
];

export {
  numColumns,
  goodsColumns,
  JSColumns,
  invoiceColumns,
  honorColumns,
  telegraphicColumns,
  discountColumns,
}