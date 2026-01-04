import { MockRequest, MockStatusError } from '@delon/mock';

interface customerManagementIntreface {
    id: number,
    name: string,
    province: string,
    citProper: string,
    meCustomer: boolean,
    becomeCustomer: boolean,
    createTime?: string,
    updateTime?: string,
} 

class customerManagement {
    private data: customerManagementIntreface[];
    constructor(data) {
        this.data = data;
    }

    getData() {
        return this.data;
    }

    set setData(item: customerManagementIntreface) {
        this.data.push(item);
    }

    add() {}

    edit(item) {}

    save(item) {}

    remove(id) {}
}
let data: customerManagementIntreface[] = [];
const arr = [true, false];
for(let i=0; i< 100; i++) {
    let id: number = i;
    data.push(<customerManagementIntreface>{
        id: id,
        name: `温小荣${i}`,
        province: '江西省',
        citProper: '赣州市',
        meCustomer: arr[Math.floor(Math.random()*arr.length)],
        becomeCustomer: arr[Math.floor(Math.random()*arr.length)],
        createTime: '2018-02-23',
        updateTime: '2018-02-23',
    });
}
let customerManagementInstance  = new customerManagement(data);

export const customerManagementList = {
    // 获取数据
    'GET /basis/customerManagement': () => { 
        return customerManagementInstance.getData();
    },
    // 获取数据
    'GET /basis/customerManagement/edit/:id': (req: MockRequest) => {
        return customerManagementInstance.edit(req.params.id);
    },
    // 添加数据列表
    'POST /basis/customerManagement/add': (req: MockRequest) => {
        console.log(req);
    },
    // 保存数据
    'POST /basis/customerManagement/save': (req: MockRequest) => {
        customerManagementInstance.save(req.body);
    },
    // 删除数据
    'POST /basis/customerManagement/remove': (req:MockRequest) => {
        if(req.body && req.body.id) {
            customerManagementInstance.remove(req.body.id);
        }
    },
    // 发送 Status 错误
    '/404': () => {
        throw new MockStatusError(404);
    },
};