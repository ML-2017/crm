import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'empty' })
export class EmptyPipe implements PipeTransform {
    transform(value: string, arg1: string): string {
        if (value == '' || value == null || value == undefined) {
            return arg1 ? arg1 : '空';
        } else {
            return value;
        }
    }
}
