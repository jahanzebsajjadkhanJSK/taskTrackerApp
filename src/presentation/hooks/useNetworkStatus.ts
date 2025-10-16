/**
 * useNetworkStatus Hook
 * Monitors network connectivity and provides online/offline status
 * Triggers sync when device comes online
 */

import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';

/**
 * Network status return type
 */
interface NetworkStatus {
  isOnline: boolean;
  isInternetReachable: boolean | null;
}

/**
 * Custom hook to monitor network connectivity
 * Provides real-time network status updates
 */
export const useNetworkStatus = (): NetworkStatus => {
  const [isOnline, setIsOnline] = useState<boolean>(false);
  const [isInternetReachable, setIsInternetReachable] = useState<boolean | null>(null);

  useEffect(() => {
    // Subscribe to network state updates
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsOnline(state.isConnected ?? false);
      setIsInternetReachable(state.isInternetReachable);
    });

    // Get initial state
    NetInfo.fetch().then((state) => {
      setIsOnline(state.isConnected ?? false);
      setIsInternetReachable(state.isInternetReachable);
    });

    // Cleanup subscription on unmount
    return () => {
      unsubscribe();
    };
  }, []);

  return {
    isOnline,
    isInternetReachable,
  };
};
