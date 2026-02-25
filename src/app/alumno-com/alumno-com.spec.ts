import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlumnoCom } from './alumno-com';

describe('AlumnoCom', () => {
  let component: AlumnoCom;
  let fixture: ComponentFixture<AlumnoCom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AlumnoCom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlumnoCom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
