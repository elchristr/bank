
import React, { useState, useEffect, useRef } from 'react';
import { MOCK_STATS, MOCK_ASSETS } from './constants';
import AssetCard from './components/AssetCard';
import { getPortfolioAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  
  const [refreshing, setRefreshing] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const touchStartRef = useRef(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const formatLargeNum = (val: number) => 
    val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const fetchAdvice = async () => {
    setLoadingAdvice(true);
    const result = await getPortfolioAdvice(MOCK_STATS, MOCK_ASSETS);
    setAdvice(result || "No advice available.");
    setLoadingAdvice(false);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
    setPullDistance(0);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (scrollContainerRef.current?.scrollTop === 0) {
      touchStartRef.current = e.touches[0].clientY;
    } else {
      touchStartRef.current = 0;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartRef.current === 0) return;
    const currentY = e.touches[0].clientY;
    const diff = currentY - touchStartRef.current;
    if (diff > 0) setPullDistance(Math.min(diff * 0.4, 80));
  };

  const handleTouchEnd = () => {
    if (pullDistance > 50) handleRefresh();
    else setPullDistance(0);
    touchStartRef.current = 