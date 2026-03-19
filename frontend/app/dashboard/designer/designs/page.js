'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

export default function DesignerDashboard() {
    const [products, setProducts] = useState([]);
    const { token } = useAuthStore();
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/products', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProducts(res.data.filter(p => p.stage === 'DESIGNING'));
        } catch (err) {
            toast.error('Failed to load products');
        }
    };

    const handleUpload = async (productId, e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('productId', productId);
        formData.append('designFile', file);
        formData.append('version', 1);

        try {
            await axios.post('http://localhost:5000/api/design/upload', formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            toast.success('Design uploaded successfully');
            fetchProducts();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Upload failed');
        } finally {
            setUploading(false);
        }
    };

    const updateProgress = async (productId, progress) => {
        try {
            await axios.put('http://localhost:5000/api/design/progress', { productId, progress }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success('Progress updated');
            fetchProducts();
        } catch (err) {
            toast.error('Progress update failed');
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Designer Dashboard</h2>

            {products.length === 0 ? (
                <p className="text-gray-500">No products currently in the designing stage.</p>
            ) : (
                products.map(product => (
                    <div key={product._id} className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
                        <p className="text-gray-600 mb-4">{product.description}</p>

                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Update Progress: {product.designProgress}%</label>
                            <input
                                type="range"
                                min="0" max="100"
                                defaultValue={product.designProgress}
                                onMouseUp={(e) => updateProgress(product._id, parseInt(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            />
                        </div>

                        <div className="border border-dashed border-gray-300 rounded-lg p-6 text-center">
                            <label className="cursor-pointer">
                                <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded font-medium hover:bg-blue-200 transition">
                                    {uploading ? 'Uploading...' : 'Upload Design File'}
                                </span>
                                <input
                                    type="file"
                                    className="hidden"
                                    onChange={(e) => handleUpload(product._id, e)}
                                    disabled={uploading}
                                />
                            </label>
                            <p className="text-sm text-gray-500 mt-2">PDF, JPG, PNG allowed.</p>
                        </div>

                        {product.designFiles?.length > 0 && (
                            <div className="mt-4 border-t pt-4">
                                <h4 className="font-medium text-gray-700 mb-2">Uploaded Designs:</h4>
                                <ul className="space-y-2">
                                    {product.designFiles.map(file => (
                                        <li key={file._id} className="text-sm flex justify-between items-center text-gray-600 bg-gray-50 p-2 rounded">
                                            <span>Version {file.version}</span>
                                            <a href={file.url} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">View File</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                ))
            )}
        </div>
    );
}
