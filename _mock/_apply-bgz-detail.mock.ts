import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { chunk, isEmpty , remove, find, cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface SettlementApplyBgzDetailMockData extends BaseMock {

}
class SettlementApplyBgzDetailMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                // ID
                "id|+1": 100,
                // autoid
                "autoid|+1": 60000,
                // 发货日期
                "fh_date|+1": [
                    Mock.Random.date(),
                    Mock.Random.date(),
                    Mock.Random.date(),
                ],
                // ERP发货单号
                "uf_dl_code|+1": [
                    '0000375561',
                    '0000375600',
                    '0000375564',
                    '0000375560',
                ],
                // 手写单号
                "sale_request_id|+1": [
                    442660,
                    442659,
                    442658,
                    442657,
                ],
                // 经办人
                "cst|+1": [
                    {id: 12, name: '唐祥园'},
                    {id: 34, name: '韩冠杰'},
                    {id: 45, name: '孙花魁'},
                    {id: 56, name: '王颖'},
                ],
                // 业务员
                "cperson|+1": [
                    {id:9028234, name: '龚鹏宇'},
                    {id:9219631, name: '宋淑静'},
                    {id:9020200001, name: '龚美容'},
                    {id:9020200821, name: '彭礼科'},
                ],
                // 配送公司
                "company|+1": [
                    {id: 99141, name: '江西四海通医药有限公司'},
                    {id: 1040567, name: '山东飞跃达医药物流有限公司'},
                    {id: 1020588, name: '湖南济明医药有限公司'},
                    {id: 1020560, name: '华润湖南瑞格医药有限公司'},
                ],
                // 货品
                "goods|+1": [
                    {id: '21101024', name: '小儿复方四维亚铁散', type: '10克/袋×18袋/盒×100盒/件'},
                    {id: '21226006', name: '藤黄健骨片', type: '0.5g×12片/板×2板/盒×400盒/件'},
                    {id: '21301012', name: '元七骨痛酊', type: '60ml×1瓶/盒×50小盒/中盒×4中盒/件'},
                    {id: '21132011', name: '头孢丙烯片', type: '0.25g×10片/板×1板/盒×300盒/件'},
                ],
                // 批号
                "batch|+1": [
                    '200108',
                    '200203',
                    '200205',
                    '200101',
                ],
                // 发货数量
                "fhd_iquantity|+1": [
                    23,
                    33,
                    45,
                    88,
                ],
                // 报价
                "fhd_iquotedprice|+1": [
                    38.65,
                    23.63,
                    16.61,
                    18.60,
                ],
                // 税率
                "fhd_itaxrate|+1": [
                    '17%',
                    '10%',
                    '6%',
                    '7%',
                ],
                // 附加税
                "attach_itax|+1": [
                    3434,
                    555,
                    67675,
                    5695,
                ],
                // 含税单价
                "itaxunitprice|+1": [
                    38.65,
                    23.63,
                    16.61,
                    18.60,
                ],
                // 价税合计
                "isum|+1": [
                    12096,
                    0,
                    56777,
                    567888,
                ],
                // 折扣额
                "idiscount|+1": [
                    0,
                ],
                // 正品数量
                "certified_num|+1": [
                    23,
                    43,
                    65,
                    12,
                ],
                // 赠品数量
                "gift_quantity|+1": [
                    2,
                    4,
                    0,
                    1,
                ],
                // 回款金额
                "hk_sum|+1": [
                    12096,
                    4566,
                    3434,
                    3546,
                ],
                // 正品结算数量
                "certified_js_quantity|+1": [
                    435,
                    565,
                    545,
                    344,
                ],
                // 赠品结算数量
                "gift_js_quantity|+1": [
                    34,
                    456,
                    577,
                    343,
                ],
                // 正品结算单价
                "certified_js_price|+1": [
                    34.8,
                    12.0,
                    9.9,
                    34.8,
                ],
                // 赠品结算单价
                "gift_js_price|+1": [
                    2.0,
                    1.5,
                    2.2,
                    6.6,
                ],
                // 结算金额
                "js_amount|+1": [
                    7280.16,
                    334.9,
                    2323.56,
                    3237.90,
                ],
                // 结算差额
                "js_difference|+1": [
                    254.35,
                    56.73,
                    89.73,
                    118.58,
                ],
                // 税额
                "itax|+1": [
                    2584.35,
                    586.73,
                    89.73,
                    1518.58,
                ],
                // 结算费用
                "js_cost|+1": [
                    535.02,
                    45564.23,
                    7884.24,
                    8989.56,
                ],
                // 结算分值
                "js_point|+1": [
                    370,
                    550,
                    430,
                    780,
                ],
                // 操作权限
                "_auth": {
                    edit: true,
                    delete: true,
                },
              },
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }

    /**
     * 获取列表
     * @param {pi: number, ps: number} query 
     */
    list(query: {pi: number, ps: number}): any {
        this._allData = this._originData; // 每次查询重新赋值
        let count: number = this._originData.length,
            data: any = chunk(this._allData, query.ps);
        if(!isEmpty(query)) {
            return {
                code: 0,
                count: count,
                data: data[query.pi-1],
                msg: 'success',
            };
        } else {
            return {
                code: 0,
                count: 0,
                data: [],
                msg: 'success',
            }
        }
    }
}

let settlementApplyBgzDetail = new SettlementApplyBgzDetailMock();
export const SettlementApplyBgzDetailRequest = {
    // 获取数据
    'GET /settlement/apply/bgz/detail/list': (req: MockRequest) => { 
        // debugger;
        return settlementApplyBgzDetail.list(req.queryString);
    },
    // 添加数据列表
    'POST /settlement/apply/bgz/detail/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /settlement/apply/bgz/detail/:id': (req: MockRequest) => {
        return settlementApplyBgzDetail.view(req.params.id);
    },
    // 保存数据
    'POST /settlement/apply/bgz/detail/:id': (req: MockRequest) => {
        settlementApplyBgzDetail.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /settlement/apply/bgz/detail': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            settlementApplyBgzDetail.remove(req.queryString.id);
        }
    },
};