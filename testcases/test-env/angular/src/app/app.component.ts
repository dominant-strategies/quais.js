import { Component, signal } from '@angular/core';
import { BrowserProvider, type Eip1193Provider, type Network } from 'quais';

declare global {
  interface Window {
    ethereum?: Eip1193Provider;
  }
}

@Component({
  standalone: false,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  readonly network = signal<Network | undefined>(undefined);
  readonly status = signal('');

  async connect() {
    const wallet = window.ethereum;
    this.network.set(undefined);
    if (!wallet) {
      this.status.set('No injected wallet found.');
      return;
    }

    this.status.set('Connecting…');
    try {
      await wallet.request({ method: 'quai_requestAccounts' });
      this.network.set(await new BrowserProvider(wallet).getNetwork());
      this.status.set('');
    } catch {
      this.status.set('Could not connect to the wallet.');
    }
  }
}
