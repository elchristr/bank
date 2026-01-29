
import React from 'react';
import { Asset } from '../types';

interface AssetCardProps {
  asset: Asset;
}

const AssetCard: React.FC<AssetCardProps> = ({ asset }) => {
  const formatNum = (val: number) => 
    val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="bg-[#1A1F2B]/60 backdrop-blur-md rounded-[28px] p-5 flex items-center justify-between border border-white/5 hover:bg-[#232938] transition-all cursor-pointer group">
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 rounded-2xl bg-[#2A3142] flex items-center justify-center border border-white/10 group-hover:scale-105 transition-transform">
          <img src={asset.icon} alt={asset.name} className="w-7 h-7 object-contain" />
        </div>
        <div>
          <h3 className="text-white font-bold text-[15px]">{asset.name}</h3>
          <p className="text-gray-400 text-[11px] font-medium mt-0.5">
            Today • {asset.symbol} Pool
          </p>
        </div>
      </div>
      
      <div className="text-right">
        <p className="text-white font-bold text-[15px]">
          +${formatNum(asset.valueFiat)}
        </p>
        <span className="text-blue-400 text-[10px] font-bold tracking-wider uppercase">
          {asset.apy.toFixed(1)}% APY
        </span>
      </div>
    </div>
  );
};

export default AssetCard;
