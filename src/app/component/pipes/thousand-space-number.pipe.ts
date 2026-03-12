import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
  standalone: true,
  name: 'thousandSpaceNumber'
})
export class ThousandSpaceNumberPipe implements PipeTransform {

  transform(value: number | string): string {
    if (value == null) return '';

    const num = typeof value === 'number' ? value.toFixed(2) : parseFloat(value).toFixed(0);

    let parts = num.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return parts.join('.');
  }


}
