import { NetworkService } from './networkService';

export const ExplorerService = {
  getBaseUrl(): string {
    const network = NetworkService.getNetworkName().toLowerCase();
    const networkSegment = network === 'mainnet' || network === 'public' ? 'public' : 'testnet';
    return `https://stellar.expert/explorer/${networkSegment}`;
  },

  getTransactionUrl(hash: string): string {
    return `${this.getBaseUrl()}/tx/${hash}`;
  },

  getAccountUrl(address: string): string {
    return `${this.getBaseUrl()}/account/${address}`;
  },

  getOperationUrl(opId: string): string {
    return `${this.getBaseUrl()}/op/${opId}`;
  }
};
