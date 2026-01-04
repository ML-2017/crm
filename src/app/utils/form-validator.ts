import { Observable } from 'rxjs';
import { ErrorData } from '@delon/form';
/** 座机号 */
const phoneReg = /^(([0\+]\d{2,3}-)?(0\d{2,3})-)(\d{7,8})(-(\d{3,}))?$/;
/** 手机号 */
const mobileReg = /^1[3|4|5|6|7|8|9]\d{9}$/;
/** 身份证 */
const idCardReg = /^[1-9]\d{5}(18|19|[23]\d)\d{2}(0[1-9]|1[012])(0[1-9]|[12][0-9]|3[01])\d{3}[\dXx]$/;
/**邮箱 */
const regEmail = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/
/** 座机号码格式验证 */
export const phone = (value: any): ErrorData[] | Observable<ErrorData[]> => {
  return !value || phoneReg.test(value)
    ? []
    : [{ keyword: null, message: '座机号码格式不对' }];
};

/** 身份证格式验证PX */
export const idCard = (value: any): ErrorData[] | Observable<ErrorData[]> => {
  return !value || idCardReg.test(value)
    ? []
    : [{ keyword: null, message: '身份证号码格式不对' }];
};

/** 验证手机号格式 */
export const mobile = (value: any): ErrorData[] | Observable<ErrorData[]> => {
  return !value || mobileReg.test(value)
    ? []
    : [{ keyword: null, message: '手机号码格式不对' }];
};

/** 同时验证手机座机号 */
export const tel = (value: any): ErrorData[] | Observable<ErrorData[]> => {
  return !value || phoneReg.test(value) || mobileReg.test(value)
    ? []
    : [
      {
        keyword: null,
        message: '电话号码格式不对, 请填写正确的座机或手机号',
      },
    ];
};


/** 验证邮箱 */
export const isEmail = (value: any): ErrorData[] | Observable<ErrorData[]> => {
  return !value || regEmail.test(value)
    ? []
    : [{ keyword: null, message: '邮箱格式不对, 请填写正确的邮箱' }];
};

/** 周时验证多个手机座机号 */
export const tels = (value: any): ErrorData[] | Observable<ErrorData[]> => {
  const fruits: boolean[] = [];
  String(value)
    .split(',')
    .forEach(str => {
      fruits.push(!tel || phoneReg.test(str) || mobileReg.test(str));
    });
  return !value || fruits.every(v => !!v)
    ? []
    : [
      {
        keyword: null,
        message: '电话号码格式不对, 请填写正确的座机或手机号',
      },
    ];
};

/** 验证是否数字 */
export const isNum = (
  value: string,
  errorMsg?: string,
): ErrorData[] | Observable<ErrorData[]> => {
  const reg = /^[0-9]*$/;
  return !value || reg.test(value)
    ? []
    : [
      {
        keyword: null,
        message: errorMsg ? errorMsg : '银行卡账号必需是数字',
      },
    ];
};

/** 验证中文,数字,英文*/
export const isNumChinese = (
  value: string,
  errorMsg?: string,
): ErrorData[] | Observable<ErrorData[]> => {
  const reg = /^[A-Za-z0-9\u4e00-\u9fa5]*$/
  return !value || reg.test(value)
    ? []
    : [
      {
        keyword: null,
        message: errorMsg ? errorMsg : '必需是中文,英文,数字',
      },
    ];
};


/**
 * 验证是否为银行卡号(16-18位其他位数只验证是否为数字)
 * @param {string} bankno
 * @returns {boolean}
 */
export function luhnCheck(bankno): boolean {
  if (!bankno && !/^\d*$/.test(bankno)) return false;
  const lastNum = bankno.substr(bankno.length - 1, 1); // 取出最后一位（与luhn进行比较）

  const first15Num = bankno.substr(0, bankno.length - 1); // 前16或18位
  const newArr = new Array();
  for (let i = first15Num.length - 1; i > -1; i--) {
    // 前16或18位倒序存进数组
    newArr.push(first15Num.substr(i, 1));
  }
  const arrJiShu = new Array(); // 奇数位*2的积 <9
  const arrJiShu2 = new Array(); // 奇数位*2的积 >9

  const arrOuShu = new Array(); // 偶数位数组
  for (let j = 0; j < newArr.length; j++) {
    if ((j + 1) % 2 === 1) {
      // 奇数位
      if (parseInt(newArr[j]) * 2 < 9) arrJiShu.push(parseInt(newArr[j]) * 2);
      else arrJiShu2.push(parseInt(newArr[j]) * 2);
    } else {
      // 偶数位
      arrOuShu.push(newArr[j]);
    }
  }

  const jishu_child1 = new Array(); // 奇数位*2 >9 的分割之后的数组个位数
  const jishu_child2 = new Array(); // 奇数位*2 >9 的分割之后的数组十位数
  for (let h = 0; h < arrJiShu2.length; h++) {
    jishu_child1.push(parseInt(arrJiShu2[h]) % 10);
    jishu_child2.push(parseInt(arrJiShu2[h]) / 10);
  }

  let sumJiShu = 0; // 奇数位*2 < 9 的数组之和
  let sumOuShu = 0; // 偶数位数组之和
  let sumJiShuChild1 = 0; // 奇数位*2 >9 的分割之后的数组个位数之和
  let sumJiShuChild2 = 0; // 奇数位*2 >9 的分割之后的数组十位数之和
  let sumTotal = 0;
  for (let m = 0; m < arrJiShu.length; m++) {
    sumJiShu = sumJiShu + parseInt(arrJiShu[m]);
  }

  for (let n = 0; n < arrOuShu.length; n++) {
    sumOuShu = sumOuShu + parseInt(arrOuShu[n]);
  }

  for (let p = 0; p < jishu_child1.length; p++) {
    sumJiShuChild1 = sumJiShuChild1 + parseInt(jishu_child1[p]);
    sumJiShuChild2 = sumJiShuChild2 + parseInt(jishu_child2[p]);
  }
  // 计算总和
  sumTotal = sumJiShu + sumOuShu + sumJiShuChild1 + sumJiShuChild2;

  // 计算luhn值
  const k = sumTotal % 10 === 0 ? 10 : sumTotal % 10;
  const luhn = 10 - k;
  const strBin =
    '10,18,30,35,37,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,58,60,62,65,68,69,84,87,88,94,95,98,99';

  if (
    (lastNum === luhn && strBin.indexOf(bankno.substring(0, 2)) !== -1) ||
    bankno.length === 15 ||
    bankno.length > 18
  ) {
    return true;
  } else {
    return false;
  }
}
