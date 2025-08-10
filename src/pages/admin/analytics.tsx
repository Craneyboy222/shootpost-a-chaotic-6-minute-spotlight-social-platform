import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Chart } from '../../components/Chart';
import { Loading } from '../../components/Loading';
import { Error } from '../../components/Error';

const AdminAnalyticsPage: React.FC = () => {
    const [analyticsData, setAnalyticsData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get('/api/admin/analytics')
            .then(response => {
                setAnalyticsData(response.data);
                setLoading(false);
            })
            .catch(err => {
                setError(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <Loading />;
    if (error) return <Error message="Failed to load analytics." />;

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Analytics</h1>
            <Chart data={analyticsData} />
        </div>
    );
};

export default AdminAnalyticsPage;