'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

export default function ManufacturerDashboard() {
    const [products, setProducts] = useState([]);
    const { token } = useAuthStore();

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/products', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProducts(res.data.filter(p => p.stage === 'MANUFACTURING' || p.stage === 'QUALITY'));
        } catch (err) {
            toast.error('Failed to load jobs');
        }
    };

    const updateProgress = async (productId, progress) => {
        try {
            await axios.put('http://localhost:5000/api/manufacturing/progress', { productId, progress }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success('Manufacturing progress updated');
            fetchProducts();
        } catch (err) {
            toast.error('Progress update failed');
        }
    };

    const setDate = async (productId, date) => {
        try {
            await axios.put('http://localhost:5000/api/manufacturing/date', { productId, date }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success('Expected date set');
            fetchProducts();
        } catch (err) {
            toast.error('Failed to set date');
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Manufacturing Dashboard</h2>

            {products.length === 0 ? (
                <p className="text-gray-500">No active manufacturing jobs.</p>
            ) : (
                products.map(product => (
                    <div key={product._id} className="bg-white p-6 rounded-lg shadow border border-gray-100">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">{product.title}</h3>
                                <p className="text-gray-600 mt-1">{product.description}</p>
                            </div>
                            <span className="bg-indigo-100 text-indigo-800 px-3 py-1 text-xs font-semibold rounded-full uppercase">
                                {product.stage}
                            </span>
                        </div>

                        {product.stage === 'MANUFACTURING' && (
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Progress: {product.manufacturingProgress}%</label>
                                    <input
                                        type="range"
                                        min="0" max="100"
                                        defaultValue={product.manufacturingProgress}
                                        onMouseUp={(e) => updateProgress(product._id, parseInt(e.target.value))}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Expected Completion Date</label>
                                    <input
                                        type="date"
                                        value={product.expectedCompletionDate ? product.expectedCompletionDate.split('T')[0] : ''}
                                        onChange={(e) => setDate(product._id, e.target.value)}
                                        className="block w-full max-w-xs px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                ))
            )}
        </div>
    );
}
