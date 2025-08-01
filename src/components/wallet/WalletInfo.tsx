import { useAccount, useBalance, useChainId } from 'wagmi';
import { baseSepolia } from 'wagmi/chains';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { shortenAddress } from '../../lib/utils';

export function WalletInfo() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { data: balance } = useBalance({
    address,
    chainId: baseSepolia.id,
  });

  if (!isConnected || !address) {
    return null;
  }

  const isCorrectNetwork = chainId === baseSepolia.id;

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-lg">Wallet Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Address:</span>
          <span className="text-sm font-mono">{shortenAddress(address)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Network:</span>
          <span className={`text-sm font-medium ${isCorrectNetwork ? 'text-green-600' : 'text-red-600'}`}>
            {isCorrectNetwork ? 'Base Sepolia' : 'Wrong Network'}
          </span>
        </div>
        {balance && isCorrectNetwork && (
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Balance:</span>
            <span className="text-sm font-medium">
              {parseFloat(balance.formatted).toFixed(4)} ETH
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}