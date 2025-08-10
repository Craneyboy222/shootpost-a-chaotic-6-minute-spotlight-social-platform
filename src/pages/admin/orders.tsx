import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { OrderList } from '../../components/OrderList';
import { Loading } from '../../components/Loading';
import { Error } from '../../components/Error';

const AdminOrdersPage: React.FC = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get('/api/admin/orders')
            .then(response => {
                setOrders(response.data);
                setLoading(false);
            })
            .catch(err => {
                setError(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <Loading />;
    if (error) return <Error message="Failed to load orders." />;

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Order Management</h1>
            <OrderList orders={orders} />
        </div>
    );
};

export default AdminOrdersPage;