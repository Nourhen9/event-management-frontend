import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapExplorer } from './map-explorer';

describe('MapExplorer', () => {
  let component: MapExplorer;
  let fixture: ComponentFixture<MapExplorer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MapExplorer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MapExplorer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
