import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

const Subscription = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handlePayment = async (amount, planType) => {
        setLoading(true);
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            if (!user) {
                alert('Please login to subscribe');
                navigate('/login');
                return;
            }

            const orderRes = await api.post('/payments/orders', {
                amount,
                currency: 'INR'
            });

            const options = {
                key: 'rzp_test_placeholder',
                amount: orderRes.data.amount,
                currency: orderRes.data.currency,
                name: 'Free Annadhaman',
                description: `${planType} Subscription`,
                order_id: orderRes.data.id,
                handler: async function (response) {
                    try {
                        await api.post('/payments/verify', {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                            user_id: user.id,
                            plan_type: planType
                        });
                        alert('🎉 Subscription successful!');
                    } catch (error) {
                        alert('❌ Payment verification failed');
                    }
                },
                prefill: {
                    name: user.name,
                    email: user.email,
                    contact: user.phone
                },
                theme: {
                    color: '#6366f1'
                }
            };

            const rzp = new window.Razorpay(options);
            rzp.open();

        } catch (error) {
            console.error(error);
            alert('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container fade-in" style={{ marginTop: '80px', marginBottom: '80px' }}>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <h2 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '16px', fontWeight: '800' }}>
                    Choose Your Plan 💎
                </h2>
                <p style={{ color: 'rgba(255, 255, 255, 0.95)', fontSize: '1.3rem', maxWidth: '600px', margin: '0 auto' }}>
                    Simple, transparent pricing. Start making a difference today.
                </p>
            </div>

            <div style={{ display: 'flex', gap: '32px', justifyContent: 'center', flexWrap: 'wrap' }}>

                {/* Trial Plan */}
                <div className="card" style={{
                    width: '340px',
                    textAlign: 'center',
                    padding: '48px 36px',
                    background: 'rgba(255, 255, 255, 0.95)'
                }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🎁</div>
                    <h3 style={{ color: 'var(--gray)', fontSize: '1.5rem', marginBottom: '8px' }}>Free Trial</h3>
                    <div style={{ margin: '24px 0' }}>
                        <span style={{ fontSize: '3.5rem', fontWeight: '800', background: 'var(--gradient-cool)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>₹0</span>
                        <span style={{ color: 'var(--gray)', display: 'block', marginTop: '8px' }}>for 7 days</span>
                    </div>
                    <ul style={{ listStyle: 'none', textAlign: 'left', margin: '32px 0', color: 'var(--dark)' }}>
                        <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: 'var(--success)' }}>✅</span> Access all locations
                        </li>
                        <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: 'var(--success)' }}>✅</span> Basic map features
                        </li>
                        <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: 'var(--success)' }}>✅</span> Community support
                        </li>
                    </ul>
                    <button
                        className="btn btn-outline"
                        style={{ width: '100%', fontSize: '1.05rem' }}
                        onClick={() => alert('🎉 Free trial activated!')}
                    >
                        Start Free Trial
                    </button>
                </div>

                {/* Monthly Plan */}
                <div className="card" style={{
                    width: '340px',
                    textAlign: 'center',
                    padding: '48px 36px',
                    border: '3px solid var(--primary)',
                    transform: 'scale(1.05)',
                    zIndex: 2,
                    background: 'rgba(255, 255, 255, 0.98)',
                    boxShadow: '0 20px 60px rgba(99, 102, 241, 0.3)'
                }}>
                    <div style={{
                        position: 'absolute',
                        top: '-18px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        background: 'var(--gradient-primary)',
                        color: 'white',
                        padding: '8px 24px',
                        borderRadius: '50px',
                        fontSize: '0.85rem',
                        fontWeight: '700',
                        boxShadow: '0 4px 16px rgba(99, 102, 241, 0.4)'
                    }}>
                        ⭐ MOST POPULAR
                    </div>
                    <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🔥</div>
                    <h3 style={{ color: 'var(--primary)', fontSize: '1.5rem', marginBottom: '8px', fontWeight: '700' }}>Monthly</h3>
                    <div style={{ margin: '24px 0' }}>
                        <span style={{ fontSize: '3.5rem', fontWeight: '800', background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>₹100</span>
                        <span style={{ color: 'var(--gray)', display: 'block', marginTop: '8px' }}>per month</span>
                    </div>
                    <ul style={{ listStyle: 'none', textAlign: 'left', margin: '32px 0', color: 'var(--dark)' }}>
                        <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: 'var(--success)' }}>✅</span> <strong>Unlimited</strong> access
                        </li>
                        <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: 'var(--success)' }}>✅</span> Premium map features
                        </li>
                        <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: 'var(--success)' }}>✅</span> Priority support
                        </li>
                        <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: 'var(--success)' }}>✅</span> Ad-free experience
                        </li>
                    </ul>
                    <button
                        className="btn btn-primary"
                        style={{ width: '100%', fontSize: '1.05rem' }}
                        onClick={() => handlePayment(100, 'monthly')}
                        disabled={loading}
                    >
                        Subscribe Now
                    </button>
                </div>

                {/* Quarterly Plan */}
                <div className="card" style={{
                    width: '340px',
                    textAlign: 'center',
                    padding: '48px 36px',
                    background: 'rgba(255, 255, 255, 0.95)'
                }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>💰</div>
                    <h3 style={{ color: 'var(--secondary)', fontSize: '1.5rem', marginBottom: '8px', fontWeight: '700' }}>Quarterly</h3>
                    <div style={{ margin: '24px 0' }}>
                        <span style={{ fontSize: '3.5rem', fontWeight: '800', background: 'var(--gradient-secondary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>₹150</span>
                        <span style={{ color: 'var(--gray)', display: 'block', marginTop: '8px' }}>for 3 months</span>
                    </div>
                    <div style={{
                        background: 'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)',
                        padding: '8px 16px',
                        borderRadius: '50px',
                        margin: '16px 0',
                        fontWeight: '700',
                        color: '#047857',
                        fontSize: '0.9rem'
                    }}>
                        💸 Save 50%
                    </div>
                    <ul style={{ listStyle: 'none', textAlign: 'left', margin: '32px 0', color: 'var(--dark)' }}>
                        <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: 'var(--success)' }}>✅</span> All Monthly features
                        </li>
                        <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: 'var(--success)' }}>✅</span> <strong>Best value</strong>
                        </li>
                        <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: 'var(--success)' }}>✅</span> Early feature access
                        </li>
                    </ul>
                    <button
                        className="btn btn-outline"
                        style={{ width: '100%', fontSize: '1.05rem', borderColor: 'var(--secondary)', color: 'var(--secondary)' }}
                        onClick={() => handlePayment(150, 'quarterly')}
                        disabled={loading}
                    >
                        Choose Quarterly
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Subscription;
