import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

class InvoiceDiscountDetailMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                // ID
                "id|50-150": 100,
                // 发货日期
                "delivery_date|+1": Mock.Random.date(),
                // 发货单号
                "uf_dl_code|1000-10000": 6000,
                // 销售申请单号
                "sale_record_id|2000-10000": 6000,
                // 业务员
                "customer_name|+1": [
                    '石悦',
                    '陈代森',
                    '刘茜',
                    '马立奇',
                    '周维',
                    '李丹',
                ],
                // 配送公司
                "company_name|+1": [
                    '吉林利君康源药业有限公司',
                    '四川健生医药国际发展有限公司',
                    '青岛东德医药有限公司',
                    '安徽省东华医药科技有限公司',
                    '瑞康医药安徽有限公司',
                    '安徽川洋医药贸易有限公司',
                ],
                // 货品编码
                "goods_code|+1": [
                    '21226007',
                    '21135017',
                    '21235002',
                    '21135022',
                    '21301013',
                    '21203010',
                ],
                // 货品名称
                "goods_name|+1": [
                    '藤黄健骨片',
                    '蒙脱石散',
                    '金刚藤咀嚼片',
                    '蒙脱石散',
                    '元七骨痛酊',
                    '跌打红药片',
                ],
                // 货品规格
                "goods_type|+1": [
                    '0.5g×12片/板×3板/盒×400盒/件',
                    '3g×15袋/盒×150盒/件',
                    '0.5g×12片/板×4板/盒×300盒/件',
                    '3g×14袋/盒×120盒/件',
                    '55ml/瓶×50瓶/中盒×4中盒/件',
                    '0.3g×/12片/板×3板/盒×300盒/件',
                ],
                // 单位
                "goods_unit|+1": [
                    '盒',
                ],
                // 批号
                "batch|+1": [
                    '191202',
                    '191107',
                    '191103',
                    '191104',
                    '200101',
                    '191101',
                ],
                // 流向数量
                "flow_num|1-150": 150,
                // 预留金额
                "price|100-60000": 60000,
                // 终端ID
                "terminal_id|1-150": 150,
                // 终端名称
                "terminal_name|+1": [
                    '石门县人民医院',
                    '怀化市通道县双江镇卫生院',
                    '怀化市洪江市熟坪乡卫生院',
                    '洪江市塘湾中心卫生院',
                    '沅陵县七甲坪镇中心卫生院',
                    '会同县若水镇黄茅卫生院',
                ],
                // 创建时间
                "createAt|+1": Mock.Random.datetime(),
                // 更新时间
                "updateAt|+1": Mock.Random.datetime(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let invoiceDiscountDetailMock = new InvoiceDiscountDetailMock();
export const invoiceDiscountDetailRequest = {
    // 获取数据
    'GET /invoice_discount/detail/list': (req: MockRequest) => { 
        return invoiceDiscountDetailMock.list(req.queryString);
    },
    // 添加数据列表
    'POST /invoice_discount/detail/add': (req: MockRequest) => {
        console.log(invoiceDiscountDetailMock);
    },
    // 查看
    'GEt /invoice_discount/detail/:id': (req: MockRequest) => {
        return invoiceDiscountDetailMock.view(req.params.id);
    },
    // 保存数据
    'POST /invoice_discount/detail/save/:id': (req: MockRequest) => {
        invoiceDiscountDetailMock.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /invoice_discount/detail/remove': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            invoiceDiscountDetailMock.remove(req.queryString.id);
        }
    },
};