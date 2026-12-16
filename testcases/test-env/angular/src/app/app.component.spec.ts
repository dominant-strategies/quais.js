import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ declarations: [AppComponent] }).compileComponents();
  });

  afterEach(() => vi.unstubAllGlobals());

  it('reports a missing wallet', async () => {
    vi.stubGlobal('ethereum', undefined);
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.componentInstance.connect();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('No injected wallet found.');
  });

  it('reads the network through the quais browser provider', async () => {
    const request = vi.fn(async ({ method }) => {
      if (method === 'quai_requestAccounts') return [];
      if (method === 'quai_chainId') return '0x9';
      throw new Error(`Unexpected method ${method}`);
    });
    vi.stubGlobal('ethereum', { request });
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.componentInstance.connect();
    fixture.detectChanges();

    const network = fixture.componentInstance.network();
    expect(network?.chainId).toBe(9n);
    expect(fixture.nativeElement.textContent).toContain(`Network ${network?.name}`);
  });
});
