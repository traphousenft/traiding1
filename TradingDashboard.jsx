import React, { useState, useEffect } from 'react';

const TradingDashboard = () => {
  // State for Moltbot-supplied data
  const [fearGreedIndex, setFearGreedIndex] = useState(50);
  const [fearGreedLabel, setFearGreedLabel] = useState('Neutral');
  const [newsItems, setNewsItems] = useState([]);
  const [economicEvents, setEconomicEvents] = useState([]);
  const [marketSentiment, setMarketSentiment] = useState('neutral');
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Demo data (Moltbot will replace this with real scraped data)
  useEffect(() => {
    // Initial demo data
    setNewsItems([
      { id: 1, title: 'Fed holds rates steady, signals caution', source: 'Reuters', time: '2 min ago', impact: 'high' },
      { id: 2, title: 'Tech earnings beat expectations', source: 'Bloomberg', time: '15 min ago', impact: 'medium' },
      { id: 3, title: 'Jobless claims fall to new lows', source: 'CNBC', time: '1 hour ago', impact: 'high' }
    ]);

    setEconomicEvents([
      { time: '08:30', event: 'Initial Jobless Claims', impact: 'high', forecast: '210K', previous: '215K' },
      { time: '10:00', event: 'ISM Manufacturing PMI', impact: 'high', forecast: '48.5', previous: '47.8' },
      { time: '14:00', event: 'Fed Speech - Powell', impact: 'high', forecast: '-', previous: '-' }
    ]);
  }, []);

  // Function to update data (call this when Moltbot sends new data)
  const updateDashboard = (newData) => {
    if (newData.fearGreed) {
      setFearGreedIndex(newData.fearGreed.value);
      setFearGreedLabel(newData.fearGreed.label);
    }
    if (newData.news) setNewsItems(newData.news);
    if (newData.events) setEconomicEvents(newData.events);
    if (newData.sentiment) setMarketSentiment(newData.sentiment);
    setLastUpdate(new Date());
  };

  const getFearGreedColor = (value) => {
    if (value < 25) return '#DC2626'; // Extreme Fear - Red
    if (value < 45) return '#F59E0B'; // Fear - Orange
    if (value < 55) return '#64748B'; // Neutral - Gray
    if (value < 75) return '#10B981'; // Greed - Green
    return '#22C55E'; // Extreme Greed - Bright Green
  };

  const getFearGreedGradient = (value) => {
    const percentage = value;
    return `linear-gradient(to right, #DC2626 0%, #F59E0B 25%, #64748B 50%, #10B981 75%, #22C55E 100%)`;
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0F172A',
      color: '#F8FAFC',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      {/* Header */}
      <div style={{ 
        borderBottom: '2px solid #1E293B',
        paddingBottom: '20px',
        marginBottom: '20px'
      }}>
        <h1 style={{ 
          fontSize: '32px',
          fontWeight: 'bold',
          margin: '0 0 10px 0',
          background: 'linear-gradient(to right, #0891B2, #22C55E)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          NQ/ES Futures Trading Hub
        </h1>
        <div style={{ display: 'flex', gap: '20px', fontSize: '14px', color: '#94A3B8' }}>
          <span>🔴 Live Data</span>
          <span>Last Update: {lastUpdate.toLocaleTimeString()}</span>
          <span style={{ 
            background: marketSentiment === 'bullish' ? '#10B981' : 
                       marketSentiment === 'bearish' ? '#EF4444' : '#64748B',
            padding: '2px 8px',
            borderRadius: '4px',
            fontSize: '12px'
          }}>
            {marketSentiment.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Main Grid */}
      <div style={{ 
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: '20px'
      }}>
        
        {/* Left Column - Charts & Sentiment */}
        <div style={{ gridColumn: 'span 8' }}>
          
          {/* Fear & Greed Index */}
          <div style={{
            background: '#1E293B',
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '20px',
            border: '1px solid #334155'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>
              Fear & Greed Index
            </h2>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
              {/* Gauge */}
              <div style={{ position: 'relative', width: '200px', height: '200px' }}>
                <svg viewBox="0 0 200 200" style={{ transform: 'rotate(-90deg)' }}>
                  {/* Background circle */}
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="20"
                  />
                  {/* Gradient circle */}
                  <defs>
                    <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#DC2626" />
                      <stop offset="25%" stopColor="#F59E0B" />
                      <stop offset="50%" stopColor="#64748B" />
                      <stop offset="75%" stopColor="#10B981" />
                      <stop offset="100%" stopColor="#22C55E" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="url(#gaugeGradient)"
                    strokeWidth="20"
                    strokeDasharray={`${(fearGreedIndex / 100) * 502} 502`}
                    strokeLinecap="round"
                  />
                </svg>
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '48px', fontWeight: 'bold', color: getFearGreedColor(fearGreedIndex) }}>
                    {fearGreedIndex}
                  </div>
                  <div style={{ fontSize: '14px', color: '#94A3B8' }}>
                    {fearGreedLabel}
                  </div>
                </div>
              </div>

              {/* Scale */}
              <div style={{ flex: 1 }}>
                <div style={{ marginBottom: '15px' }}>
                  <div style={{
                    height: '30px',
                    background: getFearGreedGradient(fearGreedIndex),
                    borderRadius: '8px',
                    position: 'relative'
                  }}>
                    <div style={{
                      position: 'absolute',
                      left: `${fearGreedIndex}%`,
                      top: '-8px',
                      width: '4px',
                      height: '46px',
                      background: '#FFF',
                      borderRadius: '2px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
                    }} />
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94A3B8' }}>
                  <span>Extreme Fear</span>
                  <span>Fear</span>
                  <span>Neutral</span>
                  <span>Greed</span>
                  <span>Extreme Greed</span>
                </div>
              </div>
            </div>

            <div style={{ 
              marginTop: '20px',
              padding: '12px',
              background: '#0F172A',
              borderRadius: '8px',
              fontSize: '13px',
              color: '#CBD5E1'
            }}>
              💡 <strong>Moltbot Integration:</strong> CNN Fear & Greed data updated hourly
            </div>
          </div>

          {/* Live Charts */}
          <div style={{
            background: '#1E293B',
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '20px',
            border: '1px solid #334155'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>
              Live Charts
            </h2>
            
            {/* TradingView Widgets */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              {/* NQ Chart */}
              <div style={{ background: '#0F172A', borderRadius: '8px', padding: '15px' }}>
                <h3 style={{ fontSize: '16px', marginBottom: '10px', color: '#22C55E' }}>NQ Futures</h3>
                <div style={{ 
                  height: '300px',
                  background: '#000',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid #334155'
                }}>
                  <iframe
                    src="https://www.tradingview.com/widgetembed/?frameElementId=tradingview_chart&symbol=CME_MINI:NQ1!&interval=5&hidesidetoolbar=0&symboledit=1&saveimage=1&toolbarbg=0f172a&studies=[]&theme=dark&style=1&timezone=America/New_York&withdateranges=1&hide_side_toolbar=0&allow_symbol_change=1&details=1&hotlist=1&calendar=1"
                    style={{ width: '100%', height: '100%', border: 'none' }}
                  />
                </div>
              </div>

              {/* ES Chart */}
              <div style={{ background: '#0F172A', borderRadius: '8px', padding: '15px' }}>
                <h3 style={{ fontSize: '16px', marginBottom: '10px', color: '#0891B2' }}>ES Futures</h3>
                <div style={{ 
                  height: '300px',
                  background: '#000',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid #334155'
                }}>
                  <iframe
                    src="https://www.tradingview.com/widgetembed/?frameElementId=tradingview_chart&symbol=CME_MINI:ES1!&interval=5&hidesidetoolbar=0&symboledit=1&saveimage=1&toolbarbg=0f172a&studies=[]&theme=dark&style=1&timezone=America/New_York&withdateranges=1&hide_side_toolbar=0&allow_symbol_change=1&details=1&hotlist=1&calendar=1"
                    style={{ width: '100%', height: '100%', border: 'none' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Twitter/X Feed */}
          <div style={{
            background: '#1E293B',
            borderRadius: '12px',
            padding: '24px',
            border: '1px solid #334155'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>
              Live Trading Sentiment (Twitter/X)
            </h2>
            
            <div style={{ 
              height: '400px',
              background: '#0F172A',
              borderRadius: '8px',
              overflow: 'hidden'
            }}>
              {/* Embedded Twitter Timeline */}
              <a 
                className="twitter-timeline" 
                data-theme="dark" 
                data-height="400"
                href="https://twitter.com/search?q=%23NQ%20OR%20%23ES%20OR%20%23futures%20OR%20%23trading&src=typed_query&f=live"
              >
                Loading tweets...
              </a>
              
              <div style={{ 
                padding: '20px',
                textAlign: 'center',
                color: '#64748B',
                fontSize: '14px'
              }}>
                📱 Twitter widget loads here. Add this to your HTML:<br/>
                <code style={{ background: '#1E293B', padding: '4px 8px', borderRadius: '4px', marginTop: '10px', display: 'inline-block' }}>
                  {'<script async src="https://platform.twitter.com/widgets.js"></script>'}
                </code>
              </div>
            </div>

            <div style={{ 
              marginTop: '15px',
              padding: '12px',
              background: '#0F172A',
              borderRadius: '8px',
              fontSize: '13px',
              color: '#CBD5E1'
            }}>
              💡 <strong>Moltbot Integration:</strong> Can scrape specific trading accounts and sentiment analysis
            </div>
          </div>
        </div>

        {/* Right Column - News & Events */}
        <div style={{ gridColumn: 'span 4' }}>
          
          {/* Economic Calendar */}
          <div style={{
            background: '#1E293B',
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '20px',
            border: '1px solid #334155'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>
              📅 Economic Calendar
            </h2>
            
            <div style={{ fontSize: '12px', color: '#64748B', marginBottom: '15px' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>

            {economicEvents.map((event, idx) => (
              <div 
                key={idx}
                style={{
                  background: event.impact === 'high' ? 'rgba(239, 68, 68, 0.1)' : '#0F172A',
                  borderLeft: event.impact === 'high' ? '4px solid #EF4444' : '4px solid #334155',
                  padding: '15px',
                  marginBottom: '12px',
                  borderRadius: '8px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ 
                    fontSize: '14px',
                    fontWeight: 'bold',
                    color: event.impact === 'high' ? '#FCA5A5' : '#CBD5E1'
                  }}>
                    {event.time} EST
                  </span>
                  {event.impact === 'high' && (
                    <span style={{
                      background: '#EF4444',
                      color: '#FFF',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontSize: '11px',
                      fontWeight: 'bold'
                    }}>
                      🔴 RED FOLDER
                    </span>
                  )}
                </div>
                
                <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '6px' }}>
                  {event.event}
                </div>
                
                <div style={{ display: 'flex', gap: '15px', fontSize: '12px', color: '#94A3B8' }}>
                  <span>Forecast: {event.forecast}</span>
                  <span>Previous: {event.previous}</span>
                </div>
              </div>
            ))}

            <div style={{ 
              marginTop: '15px',
              padding: '12px',
              background: '#0F172A',
              borderRadius: '8px',
              fontSize: '13px',
              color: '#CBD5E1'
            }}>
              💡 <strong>Moltbot:</strong> Scrape from Investing.com or ForexFactory
            </div>
          </div>

          {/* Breaking News */}
          <div style={{
            background: '#1E293B',
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '20px',
            border: '1px solid #334155'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>
              📰 Breaking News
            </h2>

            {newsItems.map((news) => (
              <div 
                key={news.id}
                style={{
                  background: '#0F172A',
                  padding: '15px',
                  marginBottom: '12px',
                  borderRadius: '8px',
                  borderLeft: news.impact === 'high' ? '3px solid #EF4444' : '3px solid #334155',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#1E293B'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#0F172A'}
              >
                <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '6px', color: '#F8FAFC' }}>
                  {news.title}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94A3B8' }}>
                  <span>{news.source}</span>
                  <span>{news.time}</span>
                </div>
              </div>
            ))}

            <div style={{ 
              marginTop: '15px',
              padding: '12px',
              background: '#0F172A',
              borderRadius: '8px',
              fontSize: '13px',
              color: '#CBD5E1'
            }}>
              💡 <strong>Moltbot:</strong> Scrape Bloomberg, Reuters, CNBC
            </div>
          </div>

          {/* YouTube Live Stream */}
          <div style={{
            background: '#1E293B',
            borderRadius: '12px',
            padding: '24px',
            border: '1px solid #334155'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>
              📺 Live Trading Stream
            </h2>
            
            <div style={{ 
              aspectRatio: '16/9',
              background: '#000',
              borderRadius: '8px',
              overflow: 'hidden'
            }}>
              {/* YouTube embed - replace VIDEO_ID with actual stream */}
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/live_stream?channel=UC1234567890"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ border: 'none' }}
              />
            </div>

            <div style={{ 
              marginTop: '15px',
              padding: '12px',
              background: '#0F172A',
              borderRadius: '8px',
              fontSize: '13px',
              color: '#CBD5E1'
            }}>
              💡 Replace channel ID with your favorite futures trader
            </div>
          </div>
        </div>
      </div>

      {/* Moltbot Data Update Instructions */}
      <div style={{
        marginTop: '30px',
        background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
        border: '2px solid #0891B2',
        borderRadius: '12px',
        padding: '24px'
      }}>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '15px', color: '#22C55E' }}>
          🤖 Moltbot Integration Guide
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', fontSize: '14px' }}>
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px', color: '#0891B2' }}>
              What Moltbot Should Scrape:
            </h3>
            <ul style={{ paddingLeft: '20px', color: '#CBD5E1', lineHeight: '1.8' }}>
              <li>CNN Fear & Greed Index (hourly)</li>
              <li>Economic calendar from Investing.com</li>
              <li>Breaking news from Bloomberg, Reuters, CNBC</li>
              <li>Twitter sentiment from key trading accounts</li>
              <li>Market moving headlines</li>
              <li>Red folder event alerts</li>
            </ul>
          </div>
          
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px', color: '#0891B2' }}>
              How to Send Data to Claude:
            </h3>
            <div style={{ background: '#0F172A', padding: '15px', borderRadius: '8px', color: '#CBD5E1' }}>
              <p style={{ marginBottom: '10px' }}>Tell Moltbot to format scraped data like this:</p>
              <pre style={{ fontSize: '12px', overflow: 'auto', background: '#1E293B', padding: '10px', borderRadius: '4px' }}>
{`{
  "fearGreed": {
    "value": 65,
    "label": "Greed"
  },
  "news": [...],
  "events": [...],
  "sentiment": "bullish"
}`}
              </pre>
              <p style={{ marginTop: '10px', fontSize: '13px' }}>
                Then paste it into Claude chat: "Update the dashboard with this data: [paste JSON]"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TradingDashboard;
