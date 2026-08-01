import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListSalesPage } from './list-sales-page';

describe('ListSalesPage', () => {
  let component: ListSalesPage;
  let fixture: ComponentFixture<ListSalesPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListSalesPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ListSalesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
