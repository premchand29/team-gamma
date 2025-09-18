import React from 'react';
import { WifiIcon } from './icons';

interface WifiStatusIndicatorProps {
  isOnCorrectNetwork: boolean;
  correctWifiSSID: string;
}

const WifiStatusIndicator: React.FC<WifiStatusIndicatorProps> = ({ isOnCorrectNetwork, correctWifiSSID }) => {
  const statusClasses = isOnCorrectNetwork
    ? 'bg-green-100 text-green-800'
    : 'bg-red-100 text-red-800';
  const statusText = isOnCorrectNetwork ? `Connected: ${correctWifiSSID}` : `Not on Campus Wi-Fi`;

  return (
    <div className={`flex items-center space-x-2 p-3 rounded-lg ${statusClasses}`}>
      <div className="flex items-center space-x-2">
        <WifiIcon className="h-6 w-6" />
        <span className="font-semibold">{statusText}</span>
      </div>
    </div>
  );
};

export default WifiStatusIndicator;