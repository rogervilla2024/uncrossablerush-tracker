import React, { useState, useMemo, useEffect, useRef } from 'react';

/**
 * Speed Tracker - Uncrossable Rush
 * Racing-themed crash game with speed visualization
 */
export function SpeedTracker({ rtp = 96 }) {
  const [speed, setSpeed] = useState(0);
  const [isRacing, setIsRacing] = useState(false);
  const [betAmount, setBetAmount] = useState(10);
  const [targetSpeed, setTargetSpeed] = useState(2.0);
  const [raceHistory, setRaceHistory] = useState([]);
  const [stats, setStats] = useState({ races: 0, wins: 0, profit: 0, topSpeed: 0 });
  const speedometerRef = useRef(null);

  // Speed milestones (themed as speed records)
  const speedMilestones = [
    { speed: 1.5, name: 'City Speed', icon: '🚗', color: 'text-gray-400' },
    { speed: 2.0, name: 'Highway', icon: '🚙', color: 'text-blue-400' },
    { speed: 3.0, name: 'Racing', icon: '🏎️', color: 'text-green-400' },
    { speed: 5.0, name: 'Supersonic', icon: '🚀', color: 'text-yellow-400' },
    { speed: 10.0, name: 'Light Speed', icon: '⚡', color: 'text-orange-400' },
    { speed: 50.0, name: 'Warp Speed', icon: '🌟', color: 'text-purple-400' },
    { speed: 100.0, name: 'Quantum', icon: '💫', color: 'text-pink-400' }
  ];

  // Generate crash point
  const generateCrash = () => {
    const random = Math.random();
    const crash = Math.max(1.0, (rtp / 100) / (1 - random));
    return Math.min(crash, 1000);
  };

  // Start race
  const startRace = () => {
    if (isRacing) return;
    setIsRacing(true);
    setSpeed(1.0);

    const crashPoint = generateCrash();
    const won = crashPoint >= targetSpeed;
    const profit = won ? betAmount * (targetSpeed - 1) : -betAmount;

    // Animate speed increase
    let currentSpeed = 1.0;
    const maxSpeed = Math.min(crashPoint, targetSpeed + 0.5);

    const interval = setInterval(() => {
      currentSpeed += 0.03 + Math.random() * 0.05;
      setSpeed(currentSpeed);

      if (currentSpeed >= maxSpeed || currentSpeed >= crashPoint) {
        clearInterval(interval);
        setIsRacing(false);
        setSpeed(crashPoint);

        setRaceHistory(prev => [{
          crash: crashPoint,
          target: targetSpeed,
          won,
          profit,
          timestamp: Date.now()
        }, ...prev].slice(0, 50));

        setStats(prev => ({
          races: prev.races + 1,
          wins: prev.wins + (won ? 1 : 0),
          profit: prev.profit + profit,
          topSpeed: Math.max(prev.topSpeed, crashPoint)
        }));
      }
    }, 50);
  };

  // Quick simulate
  const quickSimulate = (count) => {
    for (let i = 0; i < count; i++) {
      const crashPoint = generateCrash();
      const won = crashPoint >= targetSpeed;
      const profit = won ? betAmount * (targetSpeed - 1) : -betAmount;

      setRaceHistory(prev => [{
        crash: crashPoint,
        target: targetSpeed,
        won,
        profit,
        timestamp: Date.now()
      }, ...prev].slice(0, 50));

      setStats(prev => ({
        races: prev.races + 1,
        wins: prev.wins + (won ? 1 : 0),
        profit: prev.profit + profit,
        topSpeed: Math.max(prev.topSpeed, crashPoint)
      }));
    }
  };

  // Get current milestone
  const currentMilestone = useMemo(() => {
    for (let i = speedMilestones.length - 1; i >= 0; i--) {
      if (speed >= speedMilestones[i].speed) {
        return speedMilestones[i];
      }
    }
    return speedMilestones[0];
  }, [speed]);

  const calculations = useMemo(() => {
    const winProbability = ((rtp / 100) / targetSpeed) * 100;
    const potentialWin = betAmount * (targetSpeed - 1);

    return { winProbability, potentialWin };
  }, [targetSpeed, betAmount, rtp]);

  // Speedometer rotation (0-270 degrees for 1x-10x)
  const speedometerRotation = Math.min(270, (Math.log10(speed) / Math.log10(10)) * 270);

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-2xl">🏎️</span>
        Speed Tracker
        <span className="text-xs bg-red-600 text-white px-2 py-1 rounded ml-2">UNCROSSABLE RUSH</span>
      </h3>

      {/* Speedometer */}
      <div className="bg-gray-900 rounded-lg p-6 mb-6">
        <div className="relative w-64 h-32 mx-auto overflow-hidden">
          {/* Speedometer background */}
          <div className="absolute inset-0 flex items-end justify-center">
            <div className="w-64 h-32 border-t-8 border-l-8 border-r-8 border-gray-700 rounded-t-full relative">
              {/* Speed markers */}
              {[1, 2, 3, 5, 10].map((marker, idx) => {
                const angle = (Math.log10(marker) / Math.log10(10)) * 270 - 135;
                return (
                  <div
                    key={idx}
                    className="absolute text-xs text-gray-500"
                    style={{
                      left: `${50 + 40 * Math.cos(angle * Math.PI / 180)}%`,
                      bottom: `${40 * Math.sin(angle * Math.PI / 180) + 10}%`,
                      transform: 'translate(-50%, 50%)'
                    }}
                  >
                    {marker}x
                  </div>
                );
              })}

              {/* Needle */}
              <div
                className="absolute bottom-0 left-1/2 w-1 h-24 bg-red-500 origin-bottom transition-transform"
                style={{
                  transform: `translateX(-50%) rotate(${speedometerRotation - 135}deg)`
                }}
              >
                <div className="w-3 h-3 bg-red-500 rounded-full absolute -top-1 left-1/2 transform -translate-x-1/2" />
              </div>

              {/* Center hub */}
              <div className="absolute bottom-0 left-1/2 w-6 h-6 bg-gray-600 rounded-full transform -translate-x-1/2 translate-y-1/2" />
            </div>
          </div>
        </div>

        {/* Digital speed display */}
        <div className="text-center mt-4">
          <div className={`text-5xl font-bold font-mono ${isRacing ? 'text-red-400 animate-pulse' : 'text-yellow-400'}`}>
            {speed.toFixed(2)}x
          </div>
          <div className={`text-lg ${currentMilestone.color} flex items-center justify-center gap-2 mt-2`}>
            <span>{currentMilestone.icon}</span>
            <span>{currentMilestone.name}</span>
          </div>
        </div>

        {/* Speed bar */}
        <div className="mt-4 h-4 bg-gray-700 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-100 ${
              speed >= 10 ? 'bg-gradient-to-r from-yellow-500 to-red-500' :
              speed >= 5 ? 'bg-yellow-500' :
              speed >= 2 ? 'bg-green-500' : 'bg-blue-500'
            }`}
            style={{ width: `${Math.min((Math.log10(speed) / 2) * 100, 100)}%` }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block text-gray-400 text-xs mb-1">Bet Amount ($)</label>
          <input
            type="number"
            value={betAmount}
            onChange={(e) => setBetAmount(parseFloat(e.target.value) || 1)}
            disabled={isRacing}
            className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white"
          />
        </div>
        <div>
          <label className="block text-gray-400 text-xs mb-1">Target Speed</label>
          <input
            type="number"
            step="0.1"
            value={targetSpeed}
            onChange={(e) => setTargetSpeed(parseFloat(e.target.value) || 1.1)}
            disabled={isRacing}
            className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white"
          />
        </div>
        <div>
          <label className="block text-gray-400 text-xs mb-1">Win Chance</label>
          <div className={`bg-gray-900 rounded px-3 py-2 font-bold ${
            calculations.winProbability > 50 ? 'text-green-400' : 'text-red-400'
          }`}>
            {calculations.winProbability.toFixed(1)}%
          </div>
        </div>
        <div>
          <label className="block text-gray-400 text-xs mb-1">Potential Win</label>
          <div className="bg-gray-900 rounded px-3 py-2 text-green-400 font-bold">
            +${calculations.potentialWin.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Speed Presets */}
      <div className="flex flex-wrap gap-2 mb-6">
        {speedMilestones.map((milestone, idx) => (
          <button
            key={idx}
            onClick={() => setTargetSpeed(milestone.speed)}
            disabled={isRacing}
            className={`px-3 py-2 rounded-lg text-sm transition-all ${
              targetSpeed === milestone.speed
                ? 'bg-red-600 text-white ring-2 ring-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {milestone.icon} {milestone.speed}x
          </button>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={startRace}
          disabled={isRacing}
          className="flex-1 py-3 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white rounded-lg font-bold"
        >
          {isRacing ? '🏎️ RACING...' : '🚦 START RACE!'}
        </button>
        <button
          onClick={() => quickSimulate(10)}
          disabled={isRacing}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white rounded-lg font-medium"
        >
          10x
        </button>
        <button
          onClick={() => quickSimulate(100)}
          disabled={isRacing}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white rounded-lg font-medium"
        >
          100x
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-900 rounded-lg p-4 text-center">
          <div className="text-xs text-gray-400">Total Races</div>
          <div className="text-2xl font-bold text-white">{stats.races}</div>
        </div>
        <div className="bg-gray-900 rounded-lg p-4 text-center">
          <div className="text-xs text-gray-400">Win Rate</div>
          <div className={`text-2xl font-bold ${
            stats.races > 0 && (stats.wins / stats.races) >= 0.5 ? 'text-green-400' : 'text-red-400'
          }`}>
            {stats.races > 0 ? ((stats.wins / stats.races) * 100).toFixed(1) : 0}%
          </div>
        </div>
        <div className="bg-gray-900 rounded-lg p-4 text-center">
          <div className="text-xs text-gray-400">Top Speed</div>
          <div className="text-2xl font-bold text-red-400">{stats.topSpeed.toFixed(2)}x</div>
        </div>
        <div className="bg-gray-900 rounded-lg p-4 text-center">
          <div className="text-xs text-gray-400">Total Profit</div>
          <div className={`text-2xl font-bold ${stats.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {stats.profit >= 0 ? '+' : ''}${stats.profit.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Race History */}
      {raceHistory.length > 0 && (
        <div className="bg-gray-900 rounded-lg p-4 mb-4">
          <h4 className="text-white font-medium mb-2">Race Log</h4>
          <div className="flex flex-wrap gap-2">
            {raceHistory.slice(0, 20).map((race, idx) => {
              const milestone = speedMilestones.find((m, i) =>
                race.crash >= m.speed && (!speedMilestones[i + 1] || race.crash < speedMilestones[i + 1].speed)
              ) || speedMilestones[0];

              return (
                <div
                  key={idx}
                  className={`px-3 py-1 rounded-lg text-sm font-bold ${
                    race.won ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
                  }`}
                >
                  {milestone.icon} {race.crash.toFixed(2)}x
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Game Info */}
      <div className="bg-red-900/30 border border-red-600/50 rounded-lg p-4">
        <h4 className="text-red-400 font-bold mb-2">About Uncrossable Rush</h4>
        <p className="text-gray-300 text-sm">
          Uncrossable Rush is a racing-themed crash game with 96% RTP.
          The speed keeps increasing until the crash - cash out before you crash!
          Same mechanics as other crash games, just with a racing theme.
        </p>
      </div>
    </div>
  );
}

export default SpeedTracker;
