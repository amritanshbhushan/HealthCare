import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReschduleModalComponent } from './reschdule-modal.component';

describe('ReschduleModalComponent', () => {
  let component: ReschduleModalComponent;
  let fixture: ComponentFixture<ReschduleModalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReschduleModalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReschduleModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
