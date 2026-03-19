'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';
import StatusBadge from '@/components/StatusBadge';

export default function DirectorDashboard() {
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
            setProducts(res.data);
        } catch (err) {
            toast.error('Failed to load products');
        }
    };

    const handleAction = async (id, action) => {
        try {
            await axios.put(`http://localhost:5000/api/products/${id}/${action}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success(`Product ${action}ed`);
            fetchProducts();
        } catch (err) {
            toast.error(`Failed to ${action} product`);
        }
    };

    const changeStage = async (id, newStage) => {
        try {
            await axios.put(`http://localhost:5000/api/products/${id}/stage`, { stage: newStage, note: `Moved to ${newStage} by Director` }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success(`Stage moved to ${newStage}`);
            fetchProducts();
        } catch (err) {
            toast.error('Failed to change stage');
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6 text-gray-900">
            <h2 className="text-2xl font-bold text-gray-800">Director Approvals & Management</h2>
            <div className="grid gap-6">
                {products.map(product => (
                    <div key={product._id} className="bg-white p-6 rounded-lg shadow border border-gray-100 flex flex-col md:flex-row justify-between">
                        <div className="mb-4 md:mb-0">
                            <h3 className="text-xl font-bold text-gray-900">{product.title}</h3>
                            <p className="text-gray-600 mt-1">{product.description}</p>
                            <div className="mt-4 flex space-x-4 items-center">
                                <div>
                                    <span className="text-sm text-gray-500 block mb-1">Status</span>
                                    <StatusBadge status={product.status} />
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500 block mb-1">Stage</span>
                                    <StatusBadge status={product.stage} />
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col space-y-2 min-w-[200px]">
                            {product.status === 'PENDING' && (
                                <>
                                    <button onClick={() => handleAction(product._id, 'accept')} className="bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700 transition">Accept Product</button>
                                    <button onClick={() => handleAction(product._id, 'reject')} className="bg-red-600 text-white px-4 py-2 rounded shadow hover:bg-red-700 transition">Reject Product</button>
                                </>
                            )}

                            {product.status === 'ACCEPTED' && product.stage !== 'COMPLETED' && (
                                <div className="pt-2 border-t mt-2">
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Move Stage To:</label>
                                    <select
                                        value={product.stage}
                                        onChange={(e) => changeStage(product._id, e.target.value)}
                                        className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                                    >
                                        <option value="REQUIREMENT">Requirement</option>
                                        <option value="PLANNING">Planning</option>
                                        <option value="DESIGNING">Designing</option>
                                        <option value="MANUFACTURING">Manufacturing</option>
                                        <option value="QUALITY">Quality</option>
                                        <option value="COMPLETED">Completed</option>
                                    </select>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
