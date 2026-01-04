import { Pipe, PipeTransform } from '@angular/core';

// 数字转中文
@Pipe({ name: 'chinesNum' })
export class ChinesNumPipe implements PipeTransform {
  transform(value: number): string {
    const _num = value.toString();
    if (_num.match(/\D/) || _num.length >= 14) return '';
    let zhArray = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十']; 
    let baseArray = ['', '十', '百', '千', '万', '十', '百', '千', '亿', '十', '百', '千', '万']; 
    let string = String(value).split('').reverse().map((item, index) => { 
      // 如果当前位为0，直接输出数字， 否则输出 数字 + 进位填充字符
      item = Number(item) == 0 ? zhArray[Number(item)] : zhArray[Number(item)] + baseArray[index];
      return item;
    }).reverse().join(''); 
    string = string.replace(/^一十/, '十');  // 如果以 一十 开头，可省略一
    string = string.replace(/零+/, '零');  // 如果有多位相邻的零，只写一个即可
    return string;
  }
}
