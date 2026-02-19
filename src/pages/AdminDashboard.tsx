import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase'; // تأكد من مسار ملف السوبابيز عندك
import { Layout, Package, DollarSign, Trash2, Edit3, Plus } from 'lucide-react';

export default function AdminDashboard() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. جلب المنتجات من قاعدة البيانات
  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);
    const { data, error } = await supabase.from('products').select('*');
    if (!error) setProducts(data);
    setLoading(false);
  }

  // 2. وظيفة حذف منتج
  async function deleteProduct(id: string) {
    const confirm = window.confirm("هل أنت متأكد من حذف هذا المنتج؟");
    if (confirm) {
      await supabase.from('products').delete().eq('id', id);
      fetchProducts(); // تحديث القائمة بعد الحذف
    }
  }

  // 3. وظيفة تعديل السعر (سريعة)
  async function updatePrice(id: string, newPrice: number) {
    await supabase.from('products').update({ price: newPrice }).eq('id', id);
    fetchProducts();
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            <Layout className="w-8 h-8" /> لوحة تحكم المتجر
          </h1>
          <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition">
            <Plus className="w-4 h-4" /> إضافة منتج جديد
          </button>
        </div>

        {/* كروت الإحصائيات */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 rounded-lg"><Package className="text-blue-600" /></div>
              <div>
                <p className="text-sm text-gray-500">إجمالي المنتجات</p>
                <p className="text-2xl font-bold">{products.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* جدول المنتجات */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-right">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="p-4 text-gray-600">المنتج</th>
                <th className="p-4 text-gray-600">السعر</th>
                <th className="p-4 text-gray-600">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={3} className="p-10 text-center">جاري تحميل البيانات...</td></tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                    <td className="p-4 flex items-center gap-3">
                      <img src={product.image_url} className="w-12 h-12 rounded object-cover" alt="" />
                      <span className="font-medium">{product.name}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="text-green-600 font-bold">${product.price}</span>
                        <button 
                          onClick={() => {
                            const p = prompt("أدخل السعر الجديد:", product.price);
                            if(p) updatePrice(product.id, parseFloat(p));
                          }}
                          className="text-gray-400 hover:text-blue-500"><Edit3 size={16} />
                        </button>
                      </div>
                    </td>
                    <td className="p-4 text-left">
                      <button 
                        onClick={() => deleteProduct(product.id)}
                        className="text-red-400 hover:text-red-600 transition p-2">
                        <Trash2 size={20} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}