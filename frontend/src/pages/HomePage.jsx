import React, { useState, useEffect } from 'react';
import {
  Zap,
  TrendingUp,
  Target,
  Activity,
  CheckCircle,
  XCircle,
  ArrowRight,
  BarChart3,
  Percent,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import LiveFeed from '../components/LiveFeed';
import { useStats } from '../hooks/useStats';
import { useWebSocket } from '../hooks/useWebSocket';
import { formatNumber, formatPercent, formatTimeAgo } from '../utils/formatters';
import { gameConfig, laneMultipliers } from '../config/gameConfig';

function HomePage() {
  const { stats, laneStats, loading, error, refetch } = useStats();
  const { crossings, connected } = useWebSocket();

  // Mock data for demonstration (remove when backend is connected)
  const mockStats = {
    totalRounds: 98234,
    totalCrossings: 71456,
    avgLanesCrossed: 2.51,
    hitRate: 27.3,
    crossedRate: 72.7,
    lastUpdate: new Date().toISOString(),
  };

  const mockLaneStats = [
    { lane: 1, label: 'Lane 1', attempts: 98234, success: 79654, successRate: 81.1 },
    { lane: 2, label: 'Lane 2', attempts: 79654, success: 59234, successRate: 74.4 },
    { lane: 3, label: 'Lane 3', attempts: 59234, success: 39876, successRate: 67.3 },
    { lane: 4, label: 'Lane 4', attempts: 39876, success: 22345, successRate: 56.0 },
    { lane: 5, label: 'Lane 5', attempts: 22345, success: 9876, successRate: 44.2 },
  ];

  const displayStats = stats || mockStats;
  const displayLaneStats = laneStats || mockLaneStats;

  // Pie chart data for outcomes
  const outcomeData = [
    { name: 'Crossed', value: displayStats.crossedRate || 72.7, color: '#10b981' },
    { name: 'Hit', value: displayStats.hitRate || 27.3, color: '#f59e0b' },
  ];

  // Quick stats cards
  const quickStats = [
    {
      label: 'Total Rounds',
      value: formatNumber(displayStats.totalRounds),
      icon: Activity,
      color: 'text-rush-400',
    },
    {
      label: 'Avg Lanes Crossed',
      value: displayStats.avgLanesCrossed?.toFixed(2) || '2.51',
      icon: Target,
      color: 'text-rush-400',
    },
    {
      label: 'Success Rate',
      value: formatPercent(displayStats.crossedRate || 72.7),
      icon: CheckCircle,
      color: 'text-rush-400',
    },
    {
      label: 'Hit Rate',
      value: formatPercent(displayStats.hitRate || 27.3),
      icon: XCircle,
      color: 'text-danger-400',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="mb-12">
        <div className="card overflow-hidden">
          <div className="relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 road-bg opacity-30"></div>

            {/* Content */}
            <div className="relative p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Icon */}
                <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-rush-400 to-rush-600 rounded-2xl flex items-center justify-center shadow-rush-lg animate-pulse">
                  <Zap className="w-16 h-16 md:w-20 md:h-20 text-emerald-950" />
                </div>

                {/* Text */}
                <div className="text-center md:text-left flex-grow">
                  <h1 className="text-3xl md:text-4xl font-display text-gradient mb-3">
                    Uncrossable Rush Tracker
                  </h1>
                  <p className="text-lg text-emerald-300 mb-4">
                    Real-time fast road crossing statistics for Evoplay's Uncrossable Rush game.
                    Track success rates, analyze patterns, and view crossing history.
                  </p>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 bg-emerald-900/50 rounded-lg">
                      <Percent className="w-4 h-4 text-rush-400" />
                      <span className="text-sm text-emerald-300">
                        RTP: <span className="text-rush-400 font-semibold">{gameConfig.rtp}%</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-emerald-900/50 rounded-lg">
                      <Zap className="w-4 h-4 text-danger-400" />
                      <span className="text-sm text-emerald-300">
                        Max: <span className="text-danger-400 font-semibold">{gameConfig.maxMultiplier.toLocaleString()}x</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-emerald-900/50 rounded-lg">
                      <ArrowRight className="w-4 h-4 text-rush-400" />
                      <span className="text-sm text-emerald-300">
                        Lanes: <span className="text-rush-400 font-semibold">{gameConfig.maxLanes}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Status */}
                <div className="flex flex-col items-center gap-2">
                  <div className={`live-indicator ${connected ? '' : 'opacity-50'}`}>
                    <span className="live-dot"></span>
                    <span className="text-sm font-medium">{connected ? 'Live' : 'Connecting...'}</span>
                  </div>
                  <span className="text-xs text-emerald-500">
                    Provider: {gameConfig.provider}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Game Section */}
      <section className="mb-8">
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-emerald-100 mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-rush-400" />
            What is Uncrossable Rush?
          </h2>
          <div className="space-y-4 text-sm text-emerald-300">
            <p>Uncrossable Rush is Evoplay's adrenaline-fueled take on the road crossing instant win genre, released in 2023 as a faster, more intense sibling to their popular Chicken Road game. While both games share the fundamental mechanic of crossing traffic lanes for multipliers, Uncrossable Rush cranks up the speed and tension for players who crave quick-fire action.</p>
            <p>The gameplay is deceptively simple: cross lanes of speeding traffic to increase your multiplier, cashing out before getting hit. Each successful crossing adds to your potential payout, but the vehicles move faster and gaps are tighter than in casual alternatives. The "uncrossable" name is both a challenge and a warning - these lanes are designed to test your nerve.</p>
            <p>Evoplay designed Uncrossable Rush with a 96% RTP and multipliers reaching 5,000x for those who can navigate the furthest lanes. The neon-lit, high-speed aesthetic creates an atmosphere of urgency that matches the gameplay pace. Unlike traditional crash games where you watch a line rise, here you actively choose when to cross or cash out after each lane.</p>
            <p>The speed may make it feel skill-based, but outcomes are determined by random number generation just like all casino games. Quick reflexes can't overcome mathematics - the house edge applies to every crossing. The lane success rates shown are historical statistics, not predictors of future results. Always play within your budget.</p>
          </div>
          <div className="mt-4 pt-4 border-t border-emerald-800/50 flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-emerald-900/50 rounded-full text-xs text-emerald-400">RTP: 96%</span>
            <span className="px-3 py-1 bg-emerald-900/50 rounded-full text-xs text-emerald-400">Provider: Evoplay</span>
            <span className="px-3 py-1 bg-emerald-900/50 rounded-full text-xs text-emerald-400">Max: 5,000x</span>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="mb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => (
            <div key={index} className="stat-card">
              <stat.icon className={`w-6 h-6 ${stat.color} mb-2`} />
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Statistics */}
        <div className="lg:col-span-2 space-y-8">
          {/* Lane Success Rates */}
          <section className="card">
            <div className="card-header">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-5 h-5 text-rush-400" />
                  <h2 className="text-lg font-semibold text-emerald-100">Lane Success Rates</h2>
                </div>
                <span className="text-xs text-emerald-500">
                  Based on {formatNumber(displayStats.totalRounds)} rounds
                </span>
              </div>
            </div>
            <div className="card-body">
              {/* Lane Progress Bars */}
              <div className="space-y-4 mb-8">
                {displayLaneStats.map((lane) => (
                  <div key={lane.lane} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-emerald-300">{lane.label}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-xs text-emerald-500">
                          {formatNumber(lane.success)} / {formatNumber(lane.attempts)}
                        </span>
                        <span className={`text-sm font-semibold ${
                          lane.successRate >= 60 ? 'text-rush-400' :
                          lane.successRate >= 40 ? 'text-danger-400' :
                          'text-red-400'
                        }`}>
                          {lane.successRate.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <div className="lane-progress">
                      <div
                        className="lane-progress-fill"
                        style={{ width: `${lane.successRate}%` }}
                      ></div>
                      <div className="lane-progress-label">
                        {lane.successRate >= 30 && `${lane.successRate.toFixed(1)}%`}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bar Chart */}
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={displayLaneStats}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#153d2c" />
                    <XAxis dataKey="label" stroke="#6ee7b7" />
                    <YAxis stroke="#6ee7b7" domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0a1a14',
                        border: '1px solid #153d2c',
                        borderRadius: '8px',
                      }}
                      labelStyle={{ color: '#d1fae5' }}
                    />
                    <Bar
                      dataKey="successRate"
                      name="Success Rate"
                      fill="#10b981"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          {/* Outcome Distribution */}
          <section className="card">
            <div className="card-header">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-rush-400" />
                <h2 className="text-lg font-semibold text-emerald-100">Outcome Distribution</h2>
              </div>
            </div>
            <div className="card-body">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Pie Chart */}
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={outcomeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value.toFixed(1)}%`}
                        labelLine={{ stroke: '#6ee7b7' }}
                      >
                        {outcomeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value) => `${value.toFixed(1)}%`}
                        contentStyle={{
                          backgroundColor: '#0a1a14',
                          border: '1px solid #153d2c',
                          borderRadius: '8px',
                        }}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Outcome Stats */}
                <div className="flex flex-col justify-center space-y-6">
                  <div className="flex items-center gap-4 p-4 bg-rush-500/10 rounded-lg border border-rush-500/30">
                    <CheckCircle className="w-10 h-10 text-rush-400" />
                    <div>
                      <p className="text-2xl font-bold text-rush-400">
                        {formatPercent(displayStats.crossedRate || 72.7)}
                      </p>
                      <p className="text-sm text-emerald-400">Successfully Crossed</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-danger-500/10 rounded-lg border border-danger-500/30">
                    <XCircle className="w-10 h-10 text-danger-400" />
                    <div>
                      <p className="text-2xl font-bold text-danger-400">
                        {formatPercent(displayStats.hitRate || 27.3)}
                      </p>
                      <p className="text-sm text-emerald-400">Hit by Vehicle</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Lane Multipliers Info */}
          <section className="card">
            <div className="card-header">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-rush-400" />
                <h2 className="text-lg font-semibold text-emerald-100">Lane Multipliers</h2>
              </div>
            </div>
            <div className="card-body">
              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Lane</th>
                      <th>Multiplier</th>
                      <th>Success Rate</th>
                      <th>Risk Level</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(laneMultipliers).slice(1).map(([lane, multiplier], index) => {
                      const laneData = displayLaneStats[index];
                      const riskLevel = laneData?.successRate >= 60 ? 'Low' :
                        laneData?.successRate >= 40 ? 'Medium' : 'High';
                      const riskColor = laneData?.successRate >= 60 ? 'text-rush-400' :
                        laneData?.successRate >= 40 ? 'text-danger-400' : 'text-red-400';

                      return (
                        <tr key={lane}>
                          <td className="font-medium text-emerald-200">Lane {lane}</td>
                          <td>
                            <span className="badge-lane">{multiplier}x</span>
                          </td>
                          <td className="text-emerald-300">
                            {laneData?.successRate.toFixed(1)}%
                          </td>
                          <td>
                            <span className={`font-medium ${riskColor}`}>{riskLevel}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-emerald-500 mt-4">
                Note: Multipliers are approximate and may vary. Always check the official game for exact values.
              </p>
            </div>
          </section>
        </div>

        {/* Right Column - Live Feed */}
        <div className="lg:col-span-1">
          <LiveFeed crossings={crossings} connected={connected} />
        </div>
      </div>

      {/* Educational Notice */}
      <section className="mt-12">
        <div className="card p-6 bg-emerald-900/30 border-emerald-800/50">
          <h3 className="text-lg font-semibold text-rush-400 mb-3">Understanding the Statistics</h3>
          <div className="space-y-3 text-sm text-emerald-400">
            <p>
              <strong className="text-emerald-300">Lane Success Rates:</strong> Show the percentage of successful crossings for each lane.
              Earlier lanes typically have higher success rates than later ones.
            </p>
            <p>
              <strong className="text-emerald-300">Important Note:</strong> {gameConfig.disclaimer.fallacy}
            </p>
            <p>
              <strong className="text-emerald-300">RTP (Return to Player):</strong> The {gameConfig.rtp}% RTP means that, on average,
              players receive {gameConfig.rtp}% of their wagers back over the long term. The house edge is {gameConfig.houseEdge}%.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
