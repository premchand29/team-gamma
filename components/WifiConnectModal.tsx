import React, { useState } from 'react';
import { WifiIcon } from './icons';

interface WifiConnectModalProps {
  requiredSSID: string;
  onConnectAttempt: (ssid: string, pass: string, rememberMe: boolean) => Promise<{ success: boolean; message?: string }>;
  onClose: () => void;
}

const WifiConnectModal: React.FC<WifiConnectModalProps> = ({ requiredSSID, onConnectAttempt, onClose }) => {
    const [ssid, setSsid] = useState(requiredSSID);
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [rememberMe, setRememberMe] = useState(true);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        const result = await onConnectAttempt(ssid, password, rememberMe);

        setIsLoading(false);
        if (result.success) {
            onClose();
        } else {
            setError(result.message || 'Failed to connect.');
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            aria-modal="true"
            role="dialog"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-lg shadow-xl p-6 sm:p-8 w-full max-w-md"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="text-center">
                    <WifiIcon className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-800">Connect to Campus Wi-Fi</h2>
                    <p className="text-gray-600 mt-2">
                        You need to be connected to the secure campus network to mark attendance.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                        <label htmlFor="ssid" className="block text-sm font-medium text-gray-700">
                            Network Name (SSID)
                        </label>
                        <input
                            type="text"
                            id="ssid"
                            value={ssid}
                            onChange={(e) => setSsid(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="password"  className="block text-sm font-medium text-gray-700">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            required
                            autoFocus
                        />
                        <p className="mt-2 text-xs text-gray-500">
                            Hint: For this simulation, the password is <code className="font-mono bg-gray-200 px-1 py-0.5 rounded">sih2025</code>.
                        </p>
                    </div>

                    <div className="flex items-center">
                        <input
                            id="remember-me"
                            name="remember-me"
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                            Remember me
                        </label>
                    </div>

                    {error && <p className="text-sm text-red-600 text-center font-medium">{error}</p>}

                    <div className="flex flex-col sm:flex-row-reverse gap-3 pt-2">
                         <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:text-sm disabled:bg-blue-400 disabled:cursor-wait"
                        >
                            {isLoading ? 'Connecting...' : 'Connect'}
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:text-sm"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default WifiConnectModal;