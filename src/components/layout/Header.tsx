import { ConnectWallet } from '../wallet/ConnectWallet';
import logoSvg from '../../assets/logo.svg';

export function Header() {
  return (
    <header className="w-full bg-white">
      <div className="mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-[76px]">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <img
                src={logoSvg}
                alt="Logo"
                className="h-8 w-auto"
              />
            </div>
          </div>
          
          <div className="flex items-center">
            <ConnectWallet />
          </div>
        </div>
      </div>
    </header>
  );
}