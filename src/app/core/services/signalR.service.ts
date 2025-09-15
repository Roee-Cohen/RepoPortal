import { Injectable, signal } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { RepoAnalysis } from '../models/repos.models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SignalRService {
  private hubConnection!: signalR.HubConnection;

  public messages = signal<RepoAnalysis[]>([]);

  startConnection(token: string) {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(environment.signalR, {
        accessTokenFactory: () => token,
      })
      .withAutomaticReconnect()
      .build();

    this.hubConnection
      .start()
      .then(() => console.log('SignalR connected'))
      .catch((err) => console.error('SignalR connection error:', err));

    // Listen to updates
    this.hubConnection.on('ReceiveReport', (repo: RepoAnalysis) => {
      console.log('Received repo update:', repo);
    });
  }

  stopConnection() {
    if (this.hubConnection) this.hubConnection.stop();
  }
}
