'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';
import StatusBadge from '@/components/StatusBadge';
import Timeline from '@/components/Timeline';

export default function CustomerDashboard() {
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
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

    const getProductDetails = async (id) => {
        try {
            const res = await axios.get(`http://localhost:5000/api/products/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSelectedProduct(res.data);
        } catch (err) {
            toast.error('Failed to load Details');
        }
    };

    const approveDesign = async (designId) => {
        try {
            await axios.put('http://localhost:5000/api/design/approve', { productId: selectedProduct._id, designId }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success('Design approved!');
            getProductDetails(selectedProduct._id);
            fetchProducts();
        } catch (err) {
            toast.error('Failed to approve design');
        }
    };

    if (selectedProduct) {
        return (
            <div className="max-w-6xl mx-auto space-y-6">
                <button onClick={() => setSelectedProduct(null)} className="text-blue-600 hover:text-blue-800 font-medium tracking-wide flex items-center">
                    &larr; Back to Products
                </button>
                <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
                    <div className="flex justify-between items-start mb-6 border-b pb-4">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900">{selectedProduct.title}</h2>
                            <p className="text-gray-600 mt-2">{selectedProduct.description}</p>
                        </div>
                        <div className="text-right space-y-2">
                            <div><StatusBadge status={selectedProduct.status} /></div>
                            <div><StatusBadge status={selectedProduct.stage} /></div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <h3 className="text-xl font-bold mb-6 text-gray-800 border-b pb-2">Timeline</h3>
                            <Timeline items={selectedProduct.timeline} />
                        </div>

                        <div className="space-y-8">
                            {selectedProduct.stage === 'DESIGNING' && selectedProduct.designFiles && (
                                <div>
                                    <h3 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">Review Designs</h3>
                                    {selectedProduct.designFiles.length === 0 ? <p className="text-gray-500">No designs uploaded yet.</p> : (
                                        <div className="space-y-4">
                                            {selectedProduct.designFiles.map(file => (
                                                <div key={file._id} className="border p-4 rounded-lg bg-slate-50 relative">
                                                    {file.isApproved && <span className="absolute top-2 right-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Approved</span>}
                                                    <p className="font-semibold text-gray-700">Version {file.version}</p>
                                                    <a href={file.url} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline inline-block mt-2 font-medium">View File</a>
                                                    {!file.isApproved && (
                                                        <button onClick={() => approveDesign(file._id)} className="mt-4 block w-full bg-blue-600 text-white py-2 rounded shadow hover:bg-blue-700 transition">
                                                            Approve Design
                                                        </button>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {(selectedProduct.stage === 'MANUFACTURING' || selectedProduct.stage === 'QUALITY' || selectedProduct.stage === 'COMPLETED') && (
                                <div>
                                    <h3 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">Manufacturing Status</h3>
                                    <div className="bg-gray-50 p-4 rounded-lg border">
                                        <p className="text-gray-700 font-medium">Progress: {selectedProduct.manufacturingProgress}%</p>
                                        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2 mb-4">
                                            <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: `${selectedProduct.manufacturingProgress}%` }}></div>
                                        </div>
                                        {selectedProduct.expectedCompletionDate && (
                                            <p className="text-sm text-gray-600 mt-2">Expected Completion: {new Date(selectedProduct.expectedCompletionDate).toLocaleDateString()}</p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">My Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(product => (
                    <div key={product._id} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition cursor-pointer border border-gray-100" onClick={() => getProductDetails(product._id)}>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 truncate">{product.title}</h3>
                        <div className="flex space-x-2 mb-4">
                            <StatusBadge status={product.status} />
                            <StatusBadge status={product.stage} />
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-3 mb-4">{product.description}</p>
                        <div className="text-blue-600 text-sm font-semibold flex items-center space-x-1">
                            <span>View Details</span>
                            <span>&rarr;</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
