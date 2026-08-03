import { isConnected, requestAccess, signTransaction, getNetwork } from '@stellar/freighter-api';
import { xBullWalletConnect } from '@creit.tech/xbull-wallet-connect';
import { NetworkService } from './networkService';

export const WalletProviderService = {
  /**
   * Checks if the Freighter wallet browser extension is active and installed.
   * Leverages the official @stellar/freighter-api check package.
   */
  async isFreighterInstalled(): Promise<boolean> {
    try {
      const status = await isConnected();
      return !!status.isConnected;
    } catch {
      return false;
    }
  },

  /**
   * Checks if the xBull wallet browser extension or webview SDK is available on the window object.
   */
  async isXBullInstalled(): Promise<boolean> {
    return typeof (window as any).xBullSDK !== 'undefined' || typeof (window as any).xBullWebView !== 'undefined';
  },

  async connectFreighter(): Promise<string> {
    const installed = await this.isFreighterInstalled();
    if (!installed) {
      throw new Error('Freighter wallet extension is not installed.');
    }

    let res;
    try {
      res = await requestAccess();
    } catch (e: any) {
      throw new Error(e.message || 'Freighter is locked or unavailable. Please unlock your wallet.');
    }

    if (res.error) {
      if (res.error.includes('User denied') || res.error.includes('denied') || res.error.includes('reject')) {
        throw new Error('Access request was rejected by the user.');
      }
      throw new Error(res.error || 'Access to Freighter wallet was denied.');
    }

    if (!res.address) {
      throw new Error('Freighter is locked or no account is active. Please unlock your wallet.');
    }

    // Verify network
    try {
      const net = await getNetwork();
      if (net && !net.error && net.network) {
        const expected = NetworkService.getNetworkName().toUpperCase(); // e.g. "TESTNET"
        const current = net.network.toUpperCase();
        if (current !== expected) {
          throw new Error(`Network mismatch: Freighter is set to ${current}, but ChainRent requires ${expected}. Please change the network in your Freighter extension.`);
        }
      }
    } catch (netErr: any) {
      if (netErr.message && netErr.message.includes('Network mismatch')) {
        throw netErr;
      }
      console.warn('Failed to verify Freighter network:', netErr);
    }

    return res.address;
  },

  async connectXBull(): Promise<string> {
    const bridge = new xBullWalletConnect();
    try {
      const publicKey = await bridge.connect();
      bridge.closeConnections();
      if (!publicKey) {
        throw new Error('Could not retrieve public key from xBull.');
      }
      return publicKey;
    } catch (err: any) {
      bridge.closeConnections();
      throw new Error(err.message || 'xBull connection was rejected or failed.');
    }
  },

  async signWithFreighter(xdr: string): Promise<string> {
    try {
      const res = await signTransaction(xdr, {
        networkPassphrase: NetworkService.getNetworkPassphrase()
      });
      if (res.error) {
        throw new Error(res.error || 'Freighter transaction signing failed.');
      }
      return res.signedTxXdr;
    } catch (err: any) {
      throw new Error(err.message || 'Freighter transaction signing failed.');
    }
  },

  async signWithXBull(xdr: string, publicKey: string): Promise<string> {
    const bridge = new xBullWalletConnect();
    const networkName = NetworkService.getNetworkName().toLowerCase();
    const network = networkName === 'mainnet' ? 'public' : 'testnet';
    try {
      const signedXdr = await bridge.sign({
        xdr,
        publicKey,
        network
      });
      bridge.closeConnections();
      return signedXdr;
    } catch (err: any) {
      bridge.closeConnections();
      throw new Error(err.message || 'xBull transaction signing failed.');
    }
  }
};
