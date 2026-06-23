import React, { useState, useMemo } from 'react';
import { ShoppingCart, Search, Trash2, CheckCircle, AlertTriangle, XCircle, CreditCard } from 'lucide-react';

// Datos de productos mockeados
const initialProducts = [
  { id: 1, name: 'Cloro Granulado 5kg', price: 15990, stock: 12 },
  { id: 2, name: 'Filtro Arena 20kg', price: 24990, stock: 2 },
  { id: 3, name: 'Test Kit PH/CL', price: 8990, stock: 0 },
  { id: 4, name: 'Skimmer Standard', price: 12500, stock: 25 },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showPayment, setShowPayment] = useState(false);

  // Filtrado de productos
  const filteredProducts = initialProducts.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Cálculo de totales
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const addToCart = (product) => {
    if (product.stock === 0) return;
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1} : item);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const getStockStatus = (stock) => {
    if (stock === 0) return { icon: <XCircle className="text-red-500" />, label: 'Agotado' };
    if (stock < 5) return { icon: <AlertTriangle className="text-yellow-500" />, label: 'Stock Bajo' };
    return { icon: <CheckCircle className="text-green-500" />, label: 'Disponible' };
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <header className="mb-8 bg-blue-900 text-white p-6 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold">Piscinas Verano Perfecto</h1>
        <p className="opacity-80">Punto de Venta MVP</p>
      </header>

      {!showPayment ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Catálogo */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" />
              <input 
                type="text" 
                placeholder="Buscar productos..." 
                className="w-full p-3 pl-10 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredProducts.map(product => {
                const status = getStockStatus(product.stock);
                return (
                  <div key={product.id} className="bg-white p-4 rounded-xl border shadow-sm hover:shadow-md transition">
                    <h3 className="font-bold text-lg">{product.name}</h3>
                    <p className="text-blue-600 font-semibold">${product.price.toLocaleString()}</p>
                    <div className="flex items-center gap-2 mt-2">
                      {status.icon} <span>{status.label}</span>
                    </div>
                    <button 
                      onClick={() => addToCart(product)}
                      disabled={product.stock === 0}
                      className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-300"
                    >
                      Agregar al Carrito
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Carrito */}
          <div className="bg-white p-6 rounded-xl shadow-sm border h-fit">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><ShoppingCart /> Carrito</h2>
            {cart.length === 0 ? <p className="text-gray-500">Carrito vacío</p> : (
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div>{item.name} x{item.quantity}</div>
                    <div className="font-bold">${(item.price * item.quantity).toLocaleString()}</div>
                  </div>
                ))}
                <div className="border-t pt-4 text-xl font-bold">Total: ${total.toLocaleString()}</div>
                <button 
                  onClick={() => setShowPayment(true)}
                  className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
                >
                  Finalizar Venta
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg border">
          <h2 className="text-2xl font-bold mb-6">Procesar Pago</h2>
          <div className="space-y-4 mb-8">
            <label className="block text-sm font-medium">Medio de Pago</label>
            <select className="w-full p-3 border rounded-lg">
              <option>Efectivo</option>
              <option>Transferencia</option>
              <option>Tarjeta Crédito/Débito</option>
            </select>
          </div>
          <button 
            onClick={() => { alert('Venta registrada con éxito'); setShowPayment(false); setCart([]); }}
            className="w-full bg-blue-900 text-white py-3 rounded-lg font-bold"
          >
            Confirmar Pago y Facturar
          </button>
          <button onClick={() => setShowPayment(false)} className="w-full mt-4 text-gray-500">Volver</button>
        </div>
      )}
    </div>
  );
}