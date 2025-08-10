import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ProductList } from '../../components/ProductList';
import { Loading } from '../../components/Loading';
import { Error } from '../../components/Error';

const AdminProductsPage: React.FC = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get('/api/admin/products')
            .then(response => {
                setProducts(response.data);
                setLoading(false);
            })
            .catch(err => {
                setError(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <Loading />;
    if (error) return <Error message="Failed to load products." />;

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Product Management</h1>
            <ProductList products={products} />
        </div>
    );
};

export default AdminProductsPage;