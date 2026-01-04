import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep} from 'lodash';
const Mock = require('mockjs');

interface SaleRecordDetailMockData extends BaseMock {

}
class SaleRecordDetailMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {

                // 备案单号
                "id|50-150": 100,
                // 厂家
                "factory|+1": [
                    "FS",
                    "SH",
                ],
                // 部门
                "department|+1": [
                    '湖南妇儿线',
                    '辽宁办事处',
                    '湖南综合线',
                ],
                // 区域经理
                "regional_manager|+1": [
                    "孙花魁",
                    "张伟清",
                    "曹建霞",
                ],
                // 是否指定开户人
                "is_account_holder|+1": [
                    true,
                    false,
                ],
                // 业务员
                "salesman|+1": [
                    '杨明',
                    '谢雅筠',
                    '向凌江',
                ],
                // 省份
                "province|+1": Mock.mock('@province()'),
                // 地区
                "city|+1": Mock.mock('@city()'),
                // 是否老客户
                "is_frequent_customer|+1": [
                    true,
                    false,
                ],
                // 是否需流向
                "is_flow|+1": [
                    true,
                    false,
                ],
                // 客户类型
                "customer_type|+1": [
                    '其他',
                ],
                // 客户模式
                "customer_mode|+1": [
                    '两票制',
                    '差价模式',
                ],
                // 销售级别
                "sales_grade|+1": [
                    1,
                ],
                // 表头备注
                "head_remark|+1": [
                    '-',
                ],
                // 录入日期
                "entering_date|+1": Mock.Random.date(),
                // 备案日期
                "record_date|+1": Mock.Random.date('yyyy-MM-dd'),
                // 协议编码
                "agreement_code|+1": [
                    '老FS-YX-HT-HNBPS-2017110',
                    '老FS-YX-HT-HNBPS-2017333',
                    '老FS-YX-HT-HNBPS-2017327',
                ],
                // 推广人
                "popularizing_person|+1": [
                    '杨明',
                    '程勇',
                    '向凌江',
                ],
                // 电话
                "phone|+1": [
                    '15116141198',
                    '15843136474',
                    '18074538298',
                ],
                // 收款人
                "payee|+1": [
                    '杨明',
                    '程勇',
                    '李强',
                ],
                // 是否指定配送公司
                "is_distribution_company|+1": [
                    true,
                    false,
                ],
                // 配送公司
                "distribution_company|+1": [
                    '湖南南方医药有限公司',
                    '黑龙江省佰集星医药有限公司',
                    '怀化市康嘉医药有限责任公司',
                ],
                // 是否指定终端
                "is_terminal|+1": [
                    true,
                    false,
                ],
                // 终端
                "terminal|+1": [
                    '郴州市第一人民医院中心医院',
                    '绥化市所有发货',
                    '沅陵县中医院',
                ],
                // 货品
                "goods|+1": [
                    '赖氨酸维B12颗粒',
                    '二维亚铁颗粒',
                    '血塞通分散片',
                ],
                // 规格
                "rule|+1": [
                    '10g/袋×15袋/盒×120盒/件',
                    '5克/袋/×12袋/盒×200盒/件',
                    '0.17g/片×20片/板×1板/盒×400盒/件',
                ],
                // 出票价
                "fare|+1": [
                    21,
                    14,
                    8.8,
                ],
                // 与客户结算价
                "customer_settlement_price|+1": [
                    21,
                    14,
                    8.8,
                ],
                // 价格差异原因
                "price_variance|+1": [
                    '-',
                ],
                // 一级推广供价
                "one_promotion_price|+1": [
                    6,
                    4.2,
                    4.8,
                    9,
                ],
                // 二级推广供价
                "two_promotion_price|+1": [
                    '-',
                ],
                // 细单备注
                "detail_remark|+1": [
                    '至下个标期结束',
                    '-',
                ],
                "createAt|+1": Mock.Random.date('yyyy-MM-dd'),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let saleRecordDetail = new SaleRecordDetailMock();
export const saleRecordDetailRequest = {
    // 获取数据
    'GET /report/sale-record-detail': (req: MockRequest) => { 
        // debugger;
        return saleRecordDetail.list(req.queryString);
    },
    // 添加数据列表
    'POST /marketing/sale-record-detail/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /marketing/sale-record-detail/:id': (req: MockRequest) => {
        return saleRecordDetail.view(req.params.id);
    },
    // 保存数据
    'POST /marketing/sale-record-detail/:id': (req: MockRequest) => {
        saleRecordDetail.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /marketing/sale-record-detail': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            saleRecordDetail.remove(req.queryString.id);
        }
    },
};