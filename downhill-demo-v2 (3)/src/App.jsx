import React, { useState } from 'react';
import { Bell, Check, ChevronRight, Settings, TrendingDown, DollarSign, Calendar, PieChart, Phone, MessageCircle, AlertTriangle, TrendingUp, Award } from 'lucide-react';

export default function DownhillDemo() {
  const [currentScreen, setCurrentScreen] = useState('onboarding');

  const screens = [
    { id: 'onboarding', name: 'Onboarding' },
    { id: 'autopilot-home', name: 'Autopilot Home' },
    { id: 'manual-home', name: 'Manual Mode' },
    { id: 'notification', name: 'Notifications' },
    { id: 'second-paycheck', name: 'Second Paycheck' },
    { id: 'debt-negotiation', name: 'Debt Negotiation' },
    { id: 'credit-score', name: 'Credit Score' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom, #f1f5f9, #e2e8f0)', padding: '32px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1e293b', marginBottom: '8px' }}>
            Downhill - Interactive Demo
          </h1>
          <p style={{ color: '#64748b', fontSize: '16px' }}>Patent-Pending Financial Automation</p>
          <p style={{ color: '#94a3b8', fontSize: '14px', marginTop: '8px' }}>
            Click the buttons below to explore all 7 screens
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {screens.map((screen) => (
            <button
              key={screen.id}
              onClick={() => setCurrentScreen(screen.id)}
              style={{
                padding: '12px 20px',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '13px',
                transition: 'all 0.2s',
                background: currentScreen === screen.id ? '#2563eb' : 'white',
                color: currentScreen === screen.id ? 'white' : '#334155',
                boxShadow: currentScreen === screen.id ? '0 4px 6px rgba(0,0,0,0.1)' : '0 1px 3px rgba(0,0,0,0.1)',
              }}
            >
              {screen.name}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          {currentScreen === 'onboarding' && <OnboardingScreen />}
          {currentScreen === 'autopilot-home' && <AutopilotHomeScreen />}
          {currentScreen === 'manual-home' && <ManualAllocationScreen />}
          {currentScreen === 'notification' && <NotificationScreen />}
          {currentScreen === 'second-paycheck' && <SecondPaycheckScreen />}
          {currentScreen === 'debt-negotiation' && <DebtNegotiationScreen />}
          {currentScreen === 'credit-score' && <CreditScoreScreen />}
        </div>

        <div style={{ marginTop: '32px', textAlign: 'center', fontSize: '14px', color: '#94a3b8' }}>
          <p>💡 Share this demo with investors • All 7 screens show patent-pending features</p>
        </div>
      </div>
    </div>
  );
}

function OnboardingScreen() {
  return (
    <div style={{ width: '100%', maxWidth: '400px', background: 'white', borderRadius: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
      <div style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', padding: '24px', color: 'white' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <TrendingDown size={32} />
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>Downhill</h1>
        </div>
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>Choose Your Style</h2>
        <p style={{ color: '#bfdbfe', fontSize: '14px', margin: 0 }}>How would you like to manage your money?</p>
      </div>

      <div style={{ padding: '24px' }}>
        <div style={{ border: '2px solid #2563eb', borderRadius: '16px', padding: '24px', background: '#eff6ff', marginBottom: '16px', cursor: 'pointer' }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', background: '#2563eb', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Check color="white" size={24} />
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e293b', marginBottom: '8px' }}>✈️ Autopilot Mode</h3>
              <p style={{ fontSize: '14px', color: '#475569', marginBottom: '12px' }}>
                Set it once, forget about it. We'll handle everything automatically.
              </p>
              <ul style={{ fontSize: '12px', color: '#64748b', listStyle: 'none', padding: 0, margin: 0 }}>
                <li>✓ Bills paid automatically on time</li>
                <li>✓ Debt attacked according to your plan</li>
                <li>✓ Money saved and earning interest</li>
                <li>✓ You can override anytime</li>
              </ul>
            </div>
          </div>
        </div>

        <div style={{ border: '2px solid #cbd5e1', borderRadius: '16px', padding: '24px', background: 'white', cursor: 'pointer' }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', background: '#94a3b8', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Settings color="white" size={24} />
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e293b', marginBottom: '8px' }}>🎯 Manual Mode</h3>
              <p style={{ fontSize: '14px', color: '#475569', marginBottom: '12px' }}>
                Stay in control. Review and approve every allocation.
              </p>
              <ul style={{ fontSize: '12px', color: '#64748b', listStyle: 'none', padding: 0, margin: 0 }}>
                <li>✓ Approve each payment batch</li>
                <li>✓ Adjust allocation each payday</li>
                <li>✓ Complete transparency</li>
                <li>✓ Switch to autopilot anytime</li>
              </ul>
            </div>
          </div>
        </div>

        <p style={{ fontSize: '12px', textAlign: 'center', color: '#94a3b8', marginTop: '16px' }}>
          You can change this anytime in Settings
        </p>
      </div>
    </div>
  );
}

function AutopilotHomeScreen() {
  return (
    <div style={{ width: '100%', maxWidth: '400px', background: 'linear-gradient(to bottom, #3b82f6, #2563eb)', borderRadius: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', overflow: 'hidden', color: 'white' }}>
      <div style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingDown size={24} />
            <span style={{ fontWeight: '600' }}>Downhill</span>
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '12px' }}>✈️ Autopilot</span>
            <Bell size={20} />
          </div>
        </div>
        <h2 style={{ fontSize: '18px', margin: 0 }}>Welcome back, Sarah</h2>
      </div>

      <div style={{ margin: '0 24px 24px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', borderRadius: '16px', padding: '20px', border: '1px solid rgba(255,255,255,0.2)' }}>
        <div style={{ fontSize: '14px', color: '#bfdbfe', marginBottom: '4px' }}>Next Paycheck (Dec 27)</div>
        <div style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '16px' }}>$5,000.00</div>
        
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '14px', color: '#bfdbfe' }}>Bills to Pay</span>
            <span style={{ fontWeight: '600' }}>$2,800.00</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '14px', color: '#bfdbfe' }}>Debt Payment</span>
            <span style={{ fontWeight: '600' }}>$1,500.00</span>
          </div>
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.2)', margin: '12px 0' }}></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '14px', color: '#bfdbfe' }}>You'll Have Left</span>
            <span style={{ fontWeight: 'bold', fontSize: '20px' }}>$700.00</span>
          </div>
        </div>
      </div>

      <div style={{ margin: '0 24px 24px' }}>
        <div style={{ background: 'white', borderRadius: '12px', padding: '16px', marginBottom: '12px' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', background: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Check color="#16a34a" size={20} />
            </div>
            <div>
              <div style={{ fontWeight: '600', color: '#1e293b' }}>All Set for Dec 27</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Autopilot will handle everything</div>
            </div>
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', padding: '16px' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', background: '#dbeafe', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <DollarSign color="#2563eb" size={20} />
            </div>
            <div>
              <div style={{ fontWeight: '600', color: '#1e293b' }}>Earning in Savings</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>$1,240 at 4.5% APY</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 24px 24px' }}>
        <button style={{ width: '100%', background: '#22c55e', color: 'white', fontWeight: 'bold', padding: '16px', borderRadius: '12px', border: 'none', fontSize: '16px', cursor: 'pointer' }}>
          Review Allocation →
        </button>
      </div>
    </div>
  );
}

function ManualAllocationScreen() {
  const [tier1Amount] = useState(2805);
  const [tier3Amount] = useState(1500);
  const [savingsAmount] = useState(400);
  const total = tier1Amount + tier3Amount + savingsAmount;

  return (
    <div style={{ width: '100%', maxWidth: '400px', background: 'white', borderRadius: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
      <div style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', padding: '24px', color: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div>
            <div style={{ fontSize: '14px', color: '#c7d2fe' }}>Paycheck Received</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold' }}>$5,000.00</div>
          </div>
          <span style={{ fontSize: '12px', background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '12px', height: 'fit-content' }}>🎯 Manual</span>
        </div>
        <div style={{ fontSize: '14px', color: '#e0e7ff' }}>Review your allocation below</div>
      </div>

      <div style={{ padding: '24px' }}>
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div>
              <div style={{ fontWeight: 'bold', color: '#1e293b' }}>Tier 1: Essential Bills</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Due within 7 days</div>
            </div>
            <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#dc2626' }}>${tier1Amount.toLocaleString()}</span>
          </div>
          <div style={{ background: '#fee2e2', borderRadius: '8px', padding: '12px', fontSize: '12px', color: '#7f1d1d' }}>
            <div>• Rent: $1,500 (due Dec 31)</div>
            <div>• Insurance: $800 (due Dec 28)</div>
            <div>• Utilities: $305 (due Dec 29)</div>
            <div>• Phone: $200 (due Dec 30)</div>
          </div>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div>
              <div style={{ fontWeight: 'bold', color: '#1e293b' }}>Tier 3: Debt Payments</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Minimum payments</div>
            </div>
            <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#ea580c' }}>${tier3Amount.toLocaleString()}</span>
          </div>
          <div style={{ background: '#ffedd5', borderRadius: '8px', padding: '12px', fontSize: '12px', color: '#7c2d12' }}>
            <div>• Credit Card 1: $800</div>
            <div>• Credit Card 2: $500</div>
            <div>• Student Loan: $200</div>
          </div>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div>
              <div style={{ fontWeight: 'bold', color: '#1e293b' }}>Tier 6: Savings Goals</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Emergency fund</div>
            </div>
            <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#9333ea' }}>${savingsAmount.toLocaleString()}</span>
          </div>
          <div style={{ background: '#faf5ff', borderRadius: '8px', padding: '12px', fontSize: '12px', color: '#581c87' }}>
            Earn 4.5% APY • ${(savingsAmount * 0.045 / 12).toFixed(2)}/month interest
          </div>
        </div>

        <div style={{ borderTop: '2px solid #e2e8f0', paddingTop: '16px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#64748b', marginBottom: '8px' }}>
            <span>Allocated</span>
            <span>${total.toLocaleString()}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold', color: '#16a34a' }}>
            <span>Remaining</span>
            <span>${(5000 - total).toLocaleString()}</span>
          </div>
        </div>

        <button style={{ width: '100%', background: '#16a34a', color: 'white', fontWeight: 'bold', padding: '16px', borderRadius: '12px', border: 'none', fontSize: '16px', cursor: 'pointer', marginBottom: '12px' }}>
          Confirm & Execute Payments
        </button>
        <button style={{ width: '100%', background: '#f1f5f9', color: '#475569', fontWeight: '600', padding: '12px', borderRadius: '12px', border: 'none', fontSize: '14px', cursor: 'pointer' }}>
          Save as Template
        </button>
      </div>
    </div>
  );
}

function NotificationScreen() {
  const notifications = [
    { title: "💰 Paycheck Received", message: "$5,000 deposited", time: "Just now", type: "info" },
    { title: "✅ Payment Executed", message: "Rent paid: $1,500", time: "2 hours ago", type: "success" },
    { title: "📊 Debt Progress", message: "Paid $1,500 this month! 🎉", time: "5 hours ago", type: "celebrate" },
    { title: "💵 Interest Earned", message: "Savings earned $4.62", time: "Yesterday", type: "money" },
    { title: "⚠️ Upcoming Bills", message: "3 bills due next week", time: "2 days ago", type: "warning" },
  ];

  return (
    <div style={{ width: '100%', maxWidth: '400px', background: 'white', borderRadius: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
      <div style={{ background: 'linear-gradient(to right, #2563eb, #1d4ed8)', padding: '24px', color: 'white' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
          <Bell size={24} />
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>Notifications</h2>
        </div>
        <p style={{ color: '#bfdbfe', fontSize: '14px', margin: 0 }}>Stay updated on your finances</p>
      </div>

      <div style={{ padding: '16px', maxHeight: '500px', overflowY: 'auto' }}>
        {notifications.map((notif, index) => {
          const colors = {
            success: { bg: '#dcfce7', border: '#16a34a' },
            celebrate: { bg: '#faf5ff', border: '#9333ea' },
            money: { bg: '#dbeafe', border: '#2563eb' },
            warning: { bg: '#fed7aa', border: '#ea580c' },
            info: { bg: '#f1f5f9', border: '#64748b' },
          };
          const color = colors[notif.type] || colors.info;

          return (
            <div key={index} style={{ background: color.bg, borderLeft: `4px solid ${color.border}`, borderRadius: '12px', padding: '16px', marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', color: '#1e293b', marginBottom: '4px' }}>{notif.title}</div>
                  <div style={{ fontSize: '14px', color: '#475569' }}>{notif.message}</div>
                </div>
                <span style={{ fontSize: '12px', color: '#94a3b8', marginLeft: '8px' }}>{notif.time}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SecondPaycheckScreen() {
  return (
    <div style={{ width: '100%', maxWidth: '400px', background: 'white', borderRadius: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
      <div style={{ background: 'linear-gradient(135deg, #16a34a, #15803d)', padding: '24px', color: 'white' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <TrendingDown size={24} />
          <span style={{ fontWeight: '600' }}>Downhill</span>
        </div>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>Second Paycheck!</h2>
        <p style={{ color: '#bbf7d0', fontSize: '14px', margin: 0 }}>Your bills are already covered this month 🎉</p>
      </div>

      <div style={{ padding: '24px', background: '#f0fdf4' }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <div style={{ fontSize: '14px', color: '#64748b', marginBottom: '4px' }}>New Paycheck + Savings</div>
          <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#1e293b', marginBottom: '16px' }}>$6,756.00</div>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>
            $5,000 (paycheck) + $1,750 (savings) + $6 (interest)
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 24px' }}>
        <div style={{ background: '#dcfce7', border: '2px solid #bbf7d0', borderRadius: '12px', padding: '16px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '8px' }}>
            <div style={{ width: '32px', height: '32px', background: '#16a34a', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Check color="white" size={16} />
            </div>
            <div style={{ fontWeight: '600', color: '#166534' }}>All December Bills Paid</div>
          </div>
          <div style={{ marginLeft: '44px', fontSize: '14px', color: '#15803d' }}>
            <div>✓ Rent: $1,500</div>
            <div>✓ Insurance: $800</div>
            <div>✓ Utilities: $305</div>
            <div>✓ Phone: $200</div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <div style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b', marginBottom: '4px' }}>
            Where should this money go?
          </div>
          <div style={{ fontSize: '14px', color: '#64748b' }}>Bills are covered. Time to get ahead!</div>
        </div>

        <div style={{ marginBottom: '12px', border: '2px solid #2563eb', background: '#eff6ff', borderRadius: '12px', padding: '16px', cursor: 'pointer' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div style={{ fontWeight: 'bold', color: '#1e3a8a' }}>🎯 Attack Debt (Recommended)</div>
            <ChevronRight color="#2563eb" size={20} />
          </div>
          <div style={{ fontSize: '14px', color: '#1e40af', marginBottom: '4px' }}>
            Put $5,000 toward debt, keep $1,756 in savings
          </div>
          <div style={{ fontSize: '12px', color: '#3b82f6' }}>Payoff 3 months faster</div>
        </div>

        <div style={{ marginBottom: '12px', border: '2px solid #a855f7', background: '#faf5ff', borderRadius: '12px', padding: '16px', cursor: 'pointer' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div style={{ fontWeight: 'bold', color: '#581c87' }}>💎 Build Emergency Fund</div>
            <ChevronRight color="#9333ea" size={20} />
          </div>
          <div style={{ fontSize: '14px', color: '#7c3aed', marginBottom: '4px' }}>
            Save $4,000, pay $2,756 to debt
          </div>
          <div style={{ fontSize: '12px', color: '#a855f7' }}>Build safety net to $5,750</div>
        </div>

        <div style={{ marginBottom: '12px', border: '2px solid #cbd5e1', background: 'white', borderRadius: '12px', padding: '16px', cursor: 'pointer' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div style={{ fontWeight: 'bold', color: '#1e293b' }}>⚖️ Balanced Approach</div>
            <ChevronRight color="#64748b" size={20} />
          </div>
          <div style={{ fontSize: '14px', color: '#475569', marginBottom: '4px' }}>
            50/50 split: $3,378 debt, $3,378 savings
          </div>
          <div style={{ fontSize: '12px', color: '#64748b' }}>Best of both worlds</div>
        </div>
      </div>
    </div>
  );
}

function DebtNegotiationScreen() {
  return (
    <div style={{ width: '100%', maxWidth: '400px', background: 'white', borderRadius: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
      <div style={{ background: 'linear-gradient(135deg, #dc2626, #991b1b)', padding: '24px', color: 'white' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', alignItems: 'center' }}>
          <Phone size={24} />
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>Debt Negotiation</h2>
        </div>
        <p style={{ color: '#fecaca', fontSize: '14px', margin: 0 }}>
          We found 3 accounts ready for settlement
        </p>
      </div>

      <div style={{ padding: '24px', background: '#fef3c7', borderBottom: '1px solid #fde68a' }}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'start' }}>
          <div style={{ width: '40px', height: '40px', background: '#f59e0b', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <AlertTriangle color="white" size={20} />
          </div>
          <div>
            <div style={{ fontWeight: 'bold', color: '#92400e', marginBottom: '4px' }}>
              Potential Savings: $8,450
            </div>
            <div style={{ fontSize: '13px', color: '#78350f' }}>
              Based on your payment history, these accounts qualify for settlement
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '24px', maxHeight: '400px', overflowY: 'auto' }}>
        <div style={{ border: '2px solid #dc2626', borderRadius: '16px', padding: '20px', marginBottom: '16px', background: '#fef2f2' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 'bold', color: '#1e293b', marginBottom: '4px' }}>Capital One Credit Card</div>
              <div style={{ fontSize: '13px', color: '#64748b' }}>Account ending in 4521</div>
            </div>
            <div style={{ background: '#dc2626', color: 'white', fontSize: '11px', padding: '4px 12px', borderRadius: '12px', height: 'fit-content', fontWeight: '600' }}>
              BEST DEAL
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '12px', padding: '16px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', color: '#64748b' }}>Current Balance:</span>
              <span style={{ fontWeight: 'bold', color: '#dc2626', fontSize: '15px' }}>$12,400</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', color: '#64748b' }}>Settlement Offer:</span>
              <span style={{ fontWeight: 'bold', color: '#16a34a', fontSize: '15px' }}>$5,580 (45%)</span>
            </div>
            <div style={{ height: '1px', background: '#e2e8f0', margin: '8px 0' }}></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b' }}>You Save:</span>
              <span style={{ fontWeight: 'bold', color: '#16a34a', fontSize: '18px' }}>$6,820</span>
            </div>
          </div>

          <div style={{ background: '#dbeafe', borderRadius: '8px', padding: '12px', marginBottom: '12px' }}>
            <div style={{ fontSize: '12px', color: '#1e40af', marginBottom: '6px', fontWeight: '600' }}>
              📞 Call Script Generated
            </div>
            <div style={{ fontSize: '11px', color: '#1e40af' }}>
              "Hello, I'm calling regarding account 4521. I've been making consistent payments through Downhill and would like to discuss a settlement..."
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{ flex: 1, background: '#dc2626', color: 'white', fontWeight: '600', padding: '12px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontSize: '14px' }}>
              Start Negotiation
            </button>
            <button style={{ flex: 1, background: 'white', color: '#475569', fontWeight: '600', padding: '12px', borderRadius: '10px', border: '2px solid #e2e8f0', cursor: 'pointer', fontSize: '14px' }}>
              View Details
            </button>
          </div>
        </div>

        <div style={{ border: '2px solid #cbd5e1', borderRadius: '16px', padding: '16px', marginBottom: '16px', background: 'white' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div>
              <div style={{ fontWeight: 'bold', color: '#1e293b', fontSize: '15px' }}>Chase Credit Card</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Ending in 8734</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#64748b', textAlign: 'right' }}>Save</div>
              <div style={{ fontWeight: 'bold', color: '#16a34a', fontSize: '16px' }}>$1,200</div>
            </div>
          </div>
          <div style={{ fontSize: '13px', color: '#475569', marginBottom: '12px' }}>
            Balance: $4,000 → Offer: $2,800 (70%)
          </div>
          <button style={{ width: '100%', background: '#f1f5f9', color: '#475569', fontWeight: '600', padding: '10px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '13px' }}>
            Review Opportunity
          </button>
        </div>

        <div style={{ border: '2px solid #cbd5e1', borderRadius: '16px', padding: '16px', marginBottom: '16px', background: 'white' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div>
              <div style={{ fontWeight: 'bold', color: '#1e293b', fontSize: '15px' }}>Medical Collections</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Acct #MC-9912</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#64748b', textAlign: 'right' }}>Save</div>
              <div style={{ fontWeight: 'bold', color: '#16a34a', fontSize: '16px' }}>$430</div>
            </div>
          </div>
          <div style={{ fontSize: '13px', color: '#475569', marginBottom: '12px' }}>
            Balance: $860 → Offer: $430 (50%)
          </div>
          <button style={{ width: '100%', background: '#f1f5f9', color: '#475569', fontWeight: '600', padding: '10px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '13px' }}>
            Review Opportunity
          </button>
        </div>

        <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '16px' }}>
          <div style={{ fontWeight: 'bold', color: '#1e293b', marginBottom: '12px', fontSize: '14px' }}>
            How Downhill Helps:
          </div>
          <div style={{ fontSize: '12px', color: '#475569', lineHeight: '1.6' }}>
            <div style={{ marginBottom: '8px' }}>
              ✓ <strong>Identifies opportunities</strong> based on account age & payment history
            </div>
            <div style={{ marginBottom: '8px' }}>
              ✓ <strong>Generates call scripts</strong> with creditor-specific strategies
            </div>
            <div style={{ marginBottom: '8px' }}>
              ✓ <strong>Tracks negotiations</strong> and follow-up dates
            </div>
            <div>
              ✓ <strong>Handles pay-for-delete</strong> agreements automatically
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CreditScoreScreen() {
  return (
    <div style={{ width: '100%', maxWidth: '400px', background: 'white', borderRadius: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
      <div style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', padding: '24px', color: 'white' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', alignItems: 'center' }}>
          <TrendingUp size={24} />
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>Credit Score</h2>
        </div>
        <p style={{ color: '#e9d5ff', fontSize: '14px', margin: 0 }}>
          Track how payments improve your score
        </p>
      </div>

      <div style={{ padding: '24px' }}>
        <div style={{ background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)', borderRadius: '16px', padding: '24px', marginBottom: '24px', textAlign: 'center' }}>
          <div style={{ fontSize: '14px', color: '#64748b', marginBottom: '8px' }}>Your Credit Score</div>
          <div style={{ fontSize: '56px', fontWeight: 'bold', color: '#16a34a', marginBottom: '8px', lineHeight: 1 }}>678</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <TrendingUp size={20} color="#16a34a" />
            <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#16a34a' }}>+41 points</span>
            <span style={{ fontSize: '14px', color: '#64748b' }}>since January</span>
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <div style={{ fontWeight: 'bold', color: '#1e293b', marginBottom: '12px', fontSize: '16px' }}>
            Recent Impact
          </div>

          <div style={{ background: '#dcfce7', border: '2px solid #bbf7d0', borderRadius: '12px', padding: '16px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ fontWeight: 'bold', color: '#166534' }}>On-Time Rent Payment</div>
              <Award size={20} color="#16a34a" />
            </div>
            <div style={{ fontSize: '13px', color: '#15803d', marginBottom: '8px' }}>
              Paid Mar 1, 2024 • $1,500
            </div>
            <div style={{ background: 'white', borderRadius: '8px', padding: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Impact on score:</span>
              <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#16a34a' }}>+12 points</span>
            </div>
            <div style={{ fontSize: '11px', color: '#64748b', marginTop: '6px' }}>
              Detected: March 28, 2024 (27 days later)
            </div>
          </div>

          <div style={{ background: '#dbeafe', border: '2px solid #bfdbfe', borderRadius: '12px', padding: '16px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ fontWeight: 'bold', color: '#1e3a8a' }}>Credit Card Paid Down</div>
              <Award size={20} color="#2563eb" />
            </div>
            <div style={{ fontSize: '13px', color: '#1e40af', marginBottom: '8px' }}>
              Balance reduced to 15% utilization
            </div>
            <div style={{ background: 'white', borderRadius: '8px', padding: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Impact on score:</span>
              <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#2563eb' }}>+8 points</span>
            </div>
            <div style={{ fontSize: '11px', color: '#64748b', marginTop: '6px' }}>
              Detected: April 5, 2024 (21 days after payment)
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <div style={{ fontWeight: 'bold', color: '#1e293b', marginBottom: '12px', fontSize: '16px' }}>
            Predicted Impact
          </div>

          <div style={{ background: '#fef3c7', border: '2px solid #fde68a', borderRadius: '12px', padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'start', gap: '12px', marginBottom: '12px' }}>
              <div style={{ width: '40px', height: '40px', background: '#f59e0b', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <TrendingUp size={20} color="white" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 'bold', color: '#92400e', marginBottom: '4px' }}>
                  If you pay Capital One on time:
                </div>
                <div style={{ fontSize: '13px', color: '#78350f' }}>
                  Estimated impact in 3-4 weeks
                </div>
              </div>
            </div>
            <div style={{ background: 'white', borderRadius: '8px', padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', color: '#64748b' }}>Predicted increase:</span>
              <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#f59e0b' }}>+15 points</span>
            </div>
          </div>
        </div>

        <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '16px' }}>
          <div style={{ fontWeight: 'bold', color: '#1e293b', marginBottom: '12px', fontSize: '14px' }}>
            How This Works:
          </div>
          <div style={{ fontSize: '12px', color: '#475569', lineHeight: '1.6' }}>
            <div style={{ marginBottom: '8px' }}>
              ✓ <strong>Track payments</strong> with exact timestamps
            </div>
            <div style={{ marginBottom: '8px' }}>
              ✓ <strong>Correlate with score changes</strong> 2-4 weeks later
            </div>
            <div style={{ marginBottom: '8px' }}>
              ✓ <strong>Predict future impact</strong> using ML analysis
            </div>
            <div>
              ✓ <strong>Show ROI</strong> of financial discipline
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
