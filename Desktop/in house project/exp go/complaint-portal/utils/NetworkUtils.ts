// Network Utilities for Mobile App Connectivity
export class NetworkUtils {
  // Get the current machine's IP address
  static getCurrentIpAddress(): Promise<string> {
    return new Promise((resolve, reject) => {
      try {
        // This is a simplified version - in a real app, you might want to use
        // a more robust method to get the actual IP address
        const { exec } = require('child_process');
        
        exec('ipconfig', (error: any, stdout: string, stderr: string) => {
          if (error) {
            reject(error);
            return;
          }
          
          // Look for IPv4 addresses
          const lines = stdout.split('\n');
          for (const line of lines) {
            if (line.includes('IPv4') && line.includes(':')) {
              const ip = line.split(':').pop()?.trim();
              if (ip && ip.startsWith('10.') || ip?.startsWith('192.168.')) {
                resolve(ip);
                return;
              }
            }
          }
          
          // Fallback - return a common local IP
          resolve('10.0.2.2');
        });
      } catch (error) {
        // Fallback in case of any errors
        resolve('10.0.2.2');
      }
    });
  }
  
  // Validate if an IP address is in a valid format
  static isValidIpAddress(ip: string): boolean {
    const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipPattern.test(ip)) {
      return false;
    }
    
    const parts = ip.split('.');
    return parts.every(part => {
      const num = parseInt(part, 10);
      return num >= 0 && num <= 255;
    });
  }
  
  // Get fallback IP addresses for different environments
  static getFallbackIps(): string[] {
    return [
      '10.0.2.2',      // Android emulator
      'localhost',     // Local development
      '127.0.0.1',     // IPv4 localhost
    ];
  }
  
  // Test connectivity to a host
  static async testConnectivity(host: string, port: number = 3003): Promise<boolean> {
    try {
      const axios = require('axios');
      const url = `http://${host}:${port}/health`;
      const response = await axios.get(url, { timeout: 5000 });
      return response.status === 200;
    } catch (error) {
      return false;
    }
  }
}

export default NetworkUtils;