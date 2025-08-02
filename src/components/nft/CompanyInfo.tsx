import logoSvg from '../../assets/logo.svg';
import { BadgeCheck, ExternalLink, InstagramIcon, TwitterIcon } from 'lucide-react';
import { Button } from '../ui/button';

export function CompanyInfo() {
  return (
    <div className="border border-neutral-200 p-4 space-y-4">
      <div className="flex items-center space-x-3">
        <div className="relative">
          <div className="w-14 h-14 rounded-full border-[2px] border-neutral-200 flex items-center justify-center">
            <img src={logoSvg} alt="Kiln" className="w-14 h-14" />
          </div>
          <div className="absolute -bottom-1 -right-1">
            <BadgeCheck className="w-4 h-4 text-white bg-primary rounded-full" />
          </div>
        </div>
        <div className="flex flex-col items-center">
          <span className="font-semibold">Kiln</span>
          <span className="text-sm text-secondary">@Kiln</span>
        </div>
      </div>
      <p className="text-sm text-secondary leading-relaxed">
        Hundreds of companies use Kiln to earn rewards on their digital assets, or to whitelabel earning functionality into their products.
      </p>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-1">
          <TwitterIcon className="w-5 h-5" />
          <span className="font-medium">@Kiln</span>
        </div>
        <div className="flex items-center space-x-1">
          <InstagramIcon className="w-5 h-5" />
          <span className="font-medium">@Kiln</span>
        </div>
      </div>
      
      <div className='flex space-x-2'>
        <Button 
          className="w-full" 
          onClick={() => window.open('https://www.kiln.fi/', '_blank')}
        >
          Website
        </Button>
        <Button
          variant="outline"
          onClick={() => window.open('https://www.kiln.fi/', '_blank')}
        >
          <ExternalLink className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}