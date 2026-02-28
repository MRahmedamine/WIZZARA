import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Row, Col, Card } from 'react-bootstrap';
import { FiUsers, FiBriefcase, FiUserCheck, FiXOctagon } from 'react-icons/fi';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import api from '../../services/api';

const Dashboard = () => {
    const { t, i18n } = useTranslation();
    const [stats, setStats] = useState({
        employes: 0,
        externes: 0,
        appui: 0,
        fermes: 0
    });
    const [loading, setLoading] = useState(true);

    const COLORS = ['#4361ee', '#f72585', '#4cc9f0', '#f7a072'];

    useEffect(() => {
        const fetchStats = async () => {
            try {
                setLoading(true);
                // We fetch all lists and count them to build our stats
                const [empRes, extRes, appRes, fermRes] = await Promise.all([
                    api.get('/employes').catch(() => ({ data: { data: [] } })),
                    api.get('/externes').catch(() => ({ data: { data: [] } })),
                    api.get('/appui').catch(() => ({ data: { data: [] } })),
                    api.get('/fermes').catch(() => ({ data: { data: [] } }))
                ]);

                // Support various backend response structures
                const getCount = (res) => {
                    if (res.data?.data && Array.isArray(res.data.data)) return res.data.data.length;
                    if (Array.isArray(res.data)) return res.data.length;
                    if (res.data?.count !== undefined) return res.data.count;
                    return 0;
                };

                setStats({
                    employes: getCount(empRes),
                    externes: getCount(extRes),
                    appui: getCount(appRes),
                    fermes: getCount(fermRes),
                });
            } catch (error) {
                console.error("Failed to load dashboard stats", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const chartData = [
        { name: t('app.employes'), value: stats.employes },
        { name: t('app.externes'), value: stats.externes },
        { name: t('app.appui'), value: stats.appui },
        { name: t('app.fermes'), value: stats.fermes }
    ];

    const StatCard = ({ title, count, icon, colorClass }) => (
        <div className="card-premium h-100">
            <div className="card-body">
                <div className="stat-card">
                    <div className={`stat-icon ${colorClass}`}>
                        {icon}
                    </div>
                    <div className="stat-details">
                        <h3>{loading ? '...' : count}</h3>
                        <p>{title}</p>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div>
            <Row className="g-4 mb-4">
                <Col xl={3} lg={6} md={6}>
                    <StatCard
                        title={t('app.employes')}
                        count={stats.employes}
                        icon={<FiUsers />}
                        colorClass="icon-primary"
                    />
                </Col>
                <Col xl={3} lg={6} md={6}>
                    <StatCard
                        title={t('app.externes')}
                        count={stats.externes}
                        icon={<FiBriefcase />}
                        colorClass="icon-danger"
                    />
                </Col>
                <Col xl={3} lg={6} md={6}>
                    <StatCard
                        title={t('app.appui')}
                        count={stats.appui}
                        icon={<FiUserCheck />}
                        colorClass="icon-success"
                    />
                </Col>
                <Col xl={3} lg={6} md={6}>
                    <StatCard
                        title={t('app.fermes')}
                        count={stats.fermes}
                        icon={<FiXOctagon />}
                        colorClass="icon-warning"
                    />
                </Col>
            </Row>

            <Row className="g-4">
                <Col lg={8}>
                    <div className="card-premium h-100">
                        <div className="card-header border-0 pb-0">
                            <h5 className="mb-0 fw-bold">Répartition du Personnel</h5>
                        </div>
                        <div className="card-body" style={{ height: '350px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={chartData}
                                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                                    />
                                    <Bar dataKey="value" fill="var(--primary)" radius={[4, 4, 0, 0]} barSize={50}>
                                        {
                                            chartData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))
                                        }
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </Col>
                <Col lg={4}>
                    <div className="card-premium h-100">
                        <div className="card-header border-0 pb-0">
                            <h5 className="mb-0 fw-bold">Vue Globale</h5>
                        </div>
                        <div className="card-body d-flex align-items-center justify-content-center" style={{ height: '350px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={chartData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={70}
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {chartData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend verticalAlign="bottom" height={36} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </Col>
            </Row>
        </div>
    );
};

export default Dashboard;
