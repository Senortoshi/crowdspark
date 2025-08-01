import { useEffect, useState } from 'react';

interface WalletInfo {
  address: string;
  privateKey: string;
  publicKey: string;
  balance: number;
}

interface WalletBackup {
  address: string;
  privateKey: string;
  publicKey: string;
  network: string;
  timestamp: string;
  name: string;
}

declare global {
  interface Window {
    bsv: any;
    localStorage: Storage;
  }
}

export function useWallet() {
  const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Check if wallet exists in localStorage
  const checkExistingWallet = () => {
    const existingKey = localStorage.getItem('walletKey');
    if (existingKey && window.bsv) {
      try {
        const privateKey = window.bsv.PrivateKey.fromWIF(existingKey);
        const address = privateKey.toAddress().toString();
        const publicKey = privateKey.toPublicKey().toString();
        
        setWalletInfo({
          address,
          privateKey: existingKey,
          publicKey,
          balance: 0 // Will be updated when balance is fetched
        });
        return true;
      } catch (error) {
        console.error('Error loading existing wallet:', error);
        localStorage.removeItem('walletKey');
      }
    }
    return false;
  };

  // Create new wallet
  const createWallet = () => {
    console.log('Creating wallet...', { bsvExists: !!window.bsv });
    
    if (!window.bsv) {
      console.error('BSV library not loaded');
      throw new Error('BSV library not loaded');
    }

    setIsLoading(true);
    try {
      // Generate new private key
      const privateKey = new window.bsv.PrivateKey();
      const address = privateKey.toAddress().toString();
      const publicKey = privateKey.toPublicKey().toString();
      const privateKeyWIF = privateKey.toWIF();

      console.log('Wallet created successfully:', { address, addressLength: address.length });

      // Don't store in localStorage for project-specific wallets
      // Each project gets its own unique wallet

      const newWallet = {
        address,
        privateKey: privateKeyWIF,
        publicKey,
        balance: 0
      };

      setWalletInfo(newWallet);
      return newWallet;
    } catch (error) {
      console.error('Error creating wallet:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Generate JSON backup for download
  const generateBackup = (projectName?: string): WalletBackup => {
    if (!walletInfo) {
      throw new Error('No wallet available for backup');
    }

    const backupName = projectName 
      ? `${projectName}_funding_wallet_${walletInfo.address.slice(0, 8)}`
      : `bsv_wallet_${walletInfo.address.slice(0, 8)}`;

    return {
      address: walletInfo.address,
      privateKey: walletInfo.privateKey,
      publicKey: walletInfo.publicKey,
      network: 'mainnet',
      timestamp: new Date().toISOString(),
      name: backupName
    };
  };

  // Send BSV to an address
  const sendBSV = async (toAddress: string, amount: number, privateKeyWIF?: string) => {
    if (!window.bsv) {
      throw new Error('BSV library not loaded');
    }

    try {
      const privateKey = privateKeyWIF ? 
        window.bsv.PrivateKey.fromWIF(privateKeyWIF) :
        walletInfo ? window.bsv.PrivateKey.fromWIF(walletInfo.privateKey) : null;

      if (!privateKey) {
        throw new Error('No private key available');
      }

      // This is a basic implementation - in production you'd need to:
      // 1. Fetch UTXOs from blockchain API
      // 2. Build and sign transaction
      // 3. Broadcast to network
      console.log('Sending BSV:', { toAddress, amount, fromAddress: privateKey.toAddress().toString() });
      
      // For now, just return success - actual implementation would use SHUAllet's send functions
      return {
        success: true,
        txid: 'mock-transaction-id',
        message: 'Transaction would be sent in production'
      };
    } catch (error) {
      console.error('Error sending BSV:', error);
      throw error;
    }
  };

  // Download wallet backup as JSON file
  const downloadBackup = (projectName?: string) => {
    if (!walletInfo) {
      console.warn('No wallet info available for backup');
      return false;
    }
    
    try {
      console.log('Creating backup for project:', projectName);
      const backup = generateBackup(projectName);
      const dataStr = JSON.stringify(backup, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${backup.name}.json`;
      link.style.display = 'none';
      
      // Ensure we can append to body
      document.body.appendChild(link);
      
      // Force download with user interaction simulation
      const clickEvent = new MouseEvent('click', {
        view: window,
        bubbles: true,
        cancelable: false
      });
      link.dispatchEvent(clickEvent);
      
      // Alternative method if the above doesn't work
      setTimeout(() => {
        try {
          link.click();
        } catch (e) {
          console.warn('Backup download click failed:', e);
        }
      }, 10);
      
      // Cleanup
      setTimeout(() => {
        try {
          if (document.body.contains(link)) {
            document.body.removeChild(link);
          }
          URL.revokeObjectURL(url);
        } catch (e) {
          console.warn('Backup cleanup failed:', e);
        }
      }, 1000);
      
      console.log('Wallet backup download triggered for:', backup.name);
      return true;
    } catch (error) {
      console.error('Failed to download backup:', error);
      return false;
    }
  };

  // Clear wallet (logout)
  const clearWallet = () => {
    localStorage.removeItem('walletKey');
    setWalletInfo(null);
  };

  // Check for existing wallet on mount
  useEffect(() => {
    if (window.bsv) {
      checkExistingWallet();
    } else {
      // Wait for BSV library to load
      const checkBSV = setInterval(() => {
        if (window.bsv) {
          checkExistingWallet();
          clearInterval(checkBSV);
        }
      }, 100);

      return () => clearInterval(checkBSV);
    }
  }, []);

  return {
    walletInfo,
    isLoading,
    createWallet,
    downloadBackup,
    generateBackup,
    sendBSV,
    clearWallet,
    hasWallet: !!walletInfo
  };
}