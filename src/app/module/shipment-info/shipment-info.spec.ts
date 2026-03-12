import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShipmentInfo } from './shipment-info';

describe('ShipmentInfo', () => {
  let component: ShipmentInfo;
  let fixture: ComponentFixture<ShipmentInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShipmentInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShipmentInfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
