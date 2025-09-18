import { useState, useEffect } from 'react';

const CORRECT_WIFI_SSID = "Campus_Secure_WiFi";
const CORRECT_WIFI_PASSWORD = "sih2025"; // Dummy password for simulation.

const WIFI_SSID_KEY = 'wifiSsid';
const WIFI_PASSWORD_KEY = 'wifiPassword';

export const useWifiCheck = () => {
  const [isOnCorrectNetwork, setIsOnCorrectNetwork] = useState(false);

  // On initial load, check for saved credentials
  useEffect(() => {
    const savedSsid = localStorage.getItem(WIFI_SSID_KEY);
    const savedPassword = localStorage.getItem(WIFI_PASSWORD_KEY);

    if (savedSsid && savedPassword) {
        if (savedSsid === CORRECT_WIFI_SSID && savedPassword === CORRECT_WIFI_PASSWORD) {
            // If credentials are correct, set state without showing a loading indicator
            setIsOnCorrectNetwork(true);
        } else {
            // If saved credentials are now incorrect, clear them
            localStorage.removeItem(WIFI_SSID_KEY);
            localStorage.removeItem(WIFI_PASSWORD_KEY);
        }
    }
  }, []);

  const connectToWifi = async (ssid: string, password: string, rememberMe: boolean): Promise<{ success: boolean; message?: string }> => {
    // Simulate a network connection attempt with a delay.
    return new Promise(resolve => {
        setTimeout(() => {
            if (ssid.trim() === CORRECT_WIFI_SSID && password === CORRECT_WIFI_PASSWORD) {
                setIsOnCorrectNetwork(true);
                if (rememberMe) {
                    localStorage.setItem(WIFI_SSID_KEY, ssid.trim());
                    localStorage.setItem(WIFI_PASSWORD_KEY, password);
                } else {
                    // If user unchecks "Remember me", clear stored credentials
                    localStorage.removeItem(WIFI_SSID_KEY);
                    localStorage.removeItem(WIFI_PASSWORD_KEY);
                }
                resolve({ success: true });
            } else {
                setIsOnCorrectNetwork(false);
                // On failure, always clear any stored credentials
                localStorage.removeItem(WIFI_SSID_KEY);
                localStorage.removeItem(WIFI_PASSWORD_KEY);
                
                if (ssid.trim() !== CORRECT_WIFI_SSID) {
                    resolve({ success: false, message: `Incorrect network name. Please connect to ${CORRECT_WIFI_SSID}.` });
                } else {
                    resolve({ success: false, message: "Incorrect password. Please try again." });
                }
            }
        }, 1500);
    });
  };

  return { isOnCorrectNetwork, correctWifiSSID: CORRECT_WIFI_SSID, connectToWifi };
};