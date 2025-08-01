import { useAccount, useConnect, useDisconnect, useChainId, useSwitchChain } from 'wagmi';
import { baseSepolia } from 'wagmi/chains';
import { Button } from '../ui/button';
import { shortenAddress } from '../../lib/utils';
import { toast } from 'sonner';

export function ConnectWallet() {
  const { address, isConnected } = useAccount();
  const { connectors, connect, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();

  const handleConnect = () => {
    const metaMaskConnector = connectors.find(connector => 
      connector.name.toLowerCase().includes('metamask') || 
      connector.name.toLowerCase().includes('injected')
    );

    if (metaMaskConnector) {
      connect({ connector: metaMaskConnector });
    } else if (connectors[0]) {
      connect({ connector: connectors[0] });
    }
  };

  const handleNetworkSwitch = async () => {
    try {
      await switchChain({ chainId: baseSepolia.id });
      toast.success("Network switched", {
        description: "Successfully switched to Base Sepolia",
      });
    } catch {
      toast.error("Network switch failed", {
        description: "Please switch to Base Sepolia manually",
      });
    }
  };

  if (!isConnected) {
    return (
      <Button
        onClick={handleConnect} 
        disabled={isPending}
        className="font-medium"
      >
        {isPending ? 'Connecting...' : 'Connect Wallet'}
      </Button>
    );
  }

  if (chainId !== baseSepolia.id) {
    return (
      <div className="flex items-center gap-2">
        <Button 
          variant="destructive" 
          onClick={handleNetworkSwitch}
          className="font-medium"
        >
          Switch to Base Sepolia
        </Button>
        <Button 
          variant="outline" 
          onClick={() => disconnect()}
          className="font-medium"
        >
          Disconnect
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium">
        {shortenAddress(address!)}
      </span>
      <Button 
        variant="outline" 
        onClick={() => disconnect()}
        size="sm"
        className="font-medium"
      >
        Disconnect
      </Button>
    </div>
  );
}