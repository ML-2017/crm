import { MockRequest, MockStatusError } from '@delon/mock';

interface hospitalIntreface {
    id: number, // ID
    name: string, // 医院名称
    grade: string, // 医院性质
    property: string, // 医院等级
    level: string, // 医院级别
    standing: string, // 医院地位
    city: string, // 县区
    tel: number, // 电话
    address: string, // 地址
    status: boolean, // 状态
    history_name: string, // 历史名称
    short_name: string, // 简称
    second_name: string, // 三方数据医院名称
    code: string, // 医院编码
    special: string, // 专科
    count_of_bed: string, // 床位数
    count_of_day: string, // 日门诊量
    create_time?: string,
} 

class Hospital {
    private data: hospitalIntreface[];
    constructor(data) {
        this.data = data;
    }

    getData() {
        return this.data;
    }

    set setData(item: hospitalIntreface) {
        this.data.push(item);
    }

    add() {}

    edit(item) {}

    save(item) {}

    remove(id) {}
}
let data: hospitalIntreface[] = [];
const arr = [true, false];
for(let i=0; i< 100; i++) {
    let id: number = i;
    data.push(<hospitalIntreface>{
        id: id,
        name: `安庆市立医院${i}`, // 医院名称
        grade: `一级${i}`, // 医院性质
        property: `安庆医院${i}`, // 医院等级
        level: `省区医院`, // 医院级别
        standing: `重点医院`, // 医院地位
        city: `安徽省 / 安庆市 / 待定`, // 县区
        tel: 15985636542, // 电话
        address: `长沙市岳麓区`, // 地址
        status: arr[Math.floor(Math.random()*arr.length)], // 状态
        history_name: `市立医院`, // 历史名称
        short_name: `市立医院`, // 简称
        second_name: `三方数据医院名称`, // 三方数据医院名称
        code: `SDFSF545412SF`, // 医院编码
        special: `专科医院`, // 专科
        count_of_bed: `545${i}`, // 床位数
        count_of_day: `4512`, // 日门诊量,
        create_time: '2018-10-18',
    });
}
let hospitalInstance  = new Hospital(data);

export const hospitalList = {
    // 获取数据
    'GET /basis/hospital': () => {
        return hospitalInstance.getData();
    },
    // 获取数据
    'GET /basis/hospital/edit/:id': (req: MockRequest) => {
        return hospitalInstance.edit(req.params.id);
    },
    // 添加数据列表
    'POST /basis/hospital/add': (req: MockRequest) => {
        console.log(req);
    },
    // 保存数据
    'POST /basis/hospital/save': (req: MockRequest) => {
        hospitalInstance.save(req.body);
    },
    // 删除数据
    'POST /basis/hospital/remove': (req:MockRequest) => {
        if(req.body && req.body.id) {
            hospitalInstance.remove(req.body.id);
        }
    },
    // 发送 Status 错误
    '/404': () => {
        throw new MockStatusError(404);
    },
};