import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// Función para formatear precios en pesos colombianos
const formatPrice = (price) => {
  const num = Number(price);
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(num);
};

const API_URL = 'http://localhost:3000/api/products';

function App() {
  const [view, setView] = useState('products'); // products, cart, invoice, admin
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Estados para gestión de productos (Admin)
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({ name: '', price: '', stock: '' });
  
  // Estados para factura
  const [customerData, setCustomerData] = useState({
    name: '',
    email: '',
    phone: '',
    company: ''
  });
  const [lastInvoice, setLastInvoice] = useState(null);
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setProducts(response.data);
      setError('');
    } catch (err) {
      setError('Error al cargar productos. Asegúrate de que el backend esté ejecutándose.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      if (existing.quantity < product.stock) {
        setCart(cart.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ));
      } else {
        setError(`Stock máximo alcanzado para ${product.name}`);
      }
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    setError('');
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId, delta) => {
    const item = cart.find(i => i.id === productId);
    const product = products.find(p => p.id === productId);
    if (item && product) {
      const newQty = item.quantity + delta;
      if (newQty > 0 && newQty <= product.stock) {
        setCart(cart.map(i => 
          i.id === productId ? { ...i, quantity: newQty } : i
        ));
      }
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Funciones de Admin - Gestión de Stock
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await axios.put(`${API_URL}/${editingProduct.id}`, {
          name: productForm.name,
          price: parseFloat(productForm.price),
          stock: parseInt(productForm.stock)
        });
      } else {
        await axios.post(API_URL, {
          name: productForm.name,
          price: parseFloat(productForm.price),
          stock: parseInt(productForm.stock)
        });
      }
      setShowProductForm(false);
      setEditingProduct(null);
      setProductForm({ name: '', price: '', stock: '' });
      fetchProducts();
    } catch (err) {
      setError('Error al guardar producto');
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({ name: product.name, price: product.price.toString(), stock: product.stock.toString() });
    setShowProductForm(true);
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este producto?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchProducts();
      } catch (err) {
        setError('Error al eliminar producto');
      }
    }
  };

  // Generar factura
  const generateInvoice = async () => {
    if (cart.length === 0) {
      setError('El carrito está vacío');
      return;
    }
    if (!customerData.name || !customerData.email) {
      setError('Por favor completa nombre y correo del cliente');
      return;
    }

    try {
      const invoiceData = {
        cart: cart.map(item => ({ id: item.id, quantity: item.quantity })),
        customer: customerData,
        invoiceDate: invoiceDate
      };
      
      const response = await axios.post(`${API_URL}/sell`, invoiceData);
      
      setLastInvoice({
        ...response.data,
        customer: customerData,
        invoiceDate: invoiceDate
      });
      setView('invoice');
      setCart([]);
      setCustomerData({ name: '', email: '', phone: '', company: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Error al procesar venta');
    }
  };

  const finishSale = () => {
    setLastInvoice(null);
    setView('products');
    fetchProducts();
  };

  // Renderizado según la vista
  const renderProducts = () => (
    <div className="products-grid">
      {products.filter(p => p.stock > 0).map(product => (
        <div key={product.id} className="product-card">
          <div className="product-info">
            <h3>{product.name}</h3>
            <p className="product-price">{formatPrice(product.price)}</p>
            <p className="product-stock">Stock: {product.stock} unidades</p>
          </div>
          <button 
            className="btn-add-cart"
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
          >
            Agregar al Carrito
          </button>
        </div>
      ))}
    </div>
  );

  const renderCart = () => (
    <div className="cart-container">
      <h2>Carrito de Compras</h2>
      {cart.length === 0 ? (
        <p className="empty-cart">El carrito está vacío</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p className="item-price">{formatPrice(item.price)} c/u</p>
                </div>
                <div className="cart-item-controls">
                  <button onClick={() => updateCartQuantity(item.id, -1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateCartQuantity(item.id, 1)}>+</button>
                </div>
                <div className="cart-item-subtotal">
                  <p>{formatPrice(item.price * item.quantity)}</p>
                  <button className="btn-remove" onClick={() => removeFromCart(item.id)}>×</button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="total-section">
              <h3>Total: {formatPrice(cartTotal)}</h3>
            </div>
            
            <div className="customer-form">
              <h4>Datos del Cliente</h4>
              <input
                type="text"
                placeholder="Nombre completo *"
                value={customerData.name}
                onChange={(e) => setCustomerData({...customerData, name: e.target.value})}
                required
              />
              <input
                type="email"
                placeholder="Correo electrónico *"
                value={customerData.email}
                onChange={(e) => setCustomerData({...customerData, email: e.target.value})}
                required
              />
              <input
                type="tel"
                placeholder="Número de teléfono"
                value={customerData.phone}
                onChange={(e) => setCustomerData({...customerData, phone: e.target.value})}
              />
              <input
                type="text"
                placeholder="Empresa"
                value={customerData.company}
                onChange={(e) => setCustomerData({...customerData, company: e.target.value})}
              />
              <input
                type="date"
                value={invoiceDate}
                onChange={(e) => setInvoiceDate(e.target.value)}
              />
            </div>
            
            <button className="btn-generate-invoice" onClick={generateInvoice}>
              Generar Factura
            </button>
          </div>
        </>
      )}
    </div>
  );

  const renderInvoice = () => {
    if (!lastInvoice) return null;
    
    return (
      <div className="invoice-view">
        <div className="invoice-document">
          <div className="invoice-header-section">
            <div className="company-info">
              <h2>SALESCORE</h2>
              <p>Sistema de Gestión de Inventarios</p>
            </div>
            <div className="invoice-meta">
              <p><strong>Factura:</strong> {lastInvoice.invoiceNumber}</p>
              <p><strong>Fecha:</strong> {lastInvoice.invoiceDate}</p>
            </div>
          </div>
          
          <div className="customer-section">
            <h4>Cliente</h4>
            <p><strong>Nombre:</strong> {lastInvoice.customer.name}</p>
            <p><strong>Correo:</strong> {lastInvoice.customer.email}</p>
            {lastInvoice.customer.phone && <p><strong>Teléfono:</strong> {lastInvoice.customer.phone}</p>}
            {lastInvoice.customer.company && <p><strong>Empresa:</strong> {lastInvoice.customer.company}</p>}
          </div>
          
          <table className="invoice-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Precio Unit.</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {lastInvoice.items.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>{formatPrice(item.price)}</td>
                  <td>{formatPrice(item.subtotal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="invoice-totals">
            <div className="total-row">
              <span>Subtotal:</span>
              <span>{formatPrice(lastInvoice.total)}</span>
            </div>
            <div className="total-row">
              <span>IVA (19%):</span>
              <span>{formatPrice(lastInvoice.tax)}</span>
            </div>
            <div className="total-row grand-total">
              <span>Total:</span>
              <span>{formatPrice(lastInvoice.grandTotal)}</span>
            </div>
          </div>
          
          <div className="invoice-footer">
            <p>Gracias por su preferencia</p>
            <button className="btn-new-sale" onClick={finishSale}>
              Nueva Venta
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderAdmin = () => (
    <div className="admin-panel">
      <div className="admin-header">
        <h2>Gestión de Stock</h2>
        <button 
          className="btn-add-product"
          onClick={() => {
            setEditingProduct(null);
            setProductForm({ name: '', price: '', stock: '' });
            setShowProductForm(true);
          }}
        >
          + Nuevo Producto
        </button>
      </div>
      
      {showProductForm && (
        <div className="product-form-modal">
          <form onSubmit={handleProductSubmit} className="product-form">
            <h3>{editingProduct ? 'Editar Producto' : 'Nuevo Producto'}</h3>
            <input
              type="text"
              placeholder="Nombre del producto"
              value={productForm.name}
              onChange={(e) => setProductForm({...productForm, name: e.target.value})}
              required
            />
            <input
              type="number"
              placeholder="Precio"
              value={productForm.price}
              onChange={(e) => setProductForm({...productForm, price: e.target.value})}
              step="0.01"
              required
            />
            <input
              type="number"
              placeholder="Stock inicial"
              value={productForm.stock}
              onChange={(e) => setProductForm({...productForm, stock: e.target.value})}
              required
            />
            <div className="form-actions">
              <button type="submit" className="btn-save">
                {editingProduct ? 'Actualizar' : 'Crear'}
              </button>
              <button 
                type="button" 
                className="btn-cancel"
                onClick={() => {
                  setShowProductForm(false);
                  setEditingProduct(null);
                }}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}
      
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Producto</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>#{product.id}</td>
              <td>{product.name}</td>
              <td>{formatPrice(product.price)}</td>
              <td className={product.stock < 5 ? 'low-stock' : ''}>
                {product.stock}
              </td>
              <td>
                <button className="btn-edit" onClick={() => handleEditProduct(product)}>
                  Editar
                </button>
                <button className="btn-delete" onClick={() => handleDeleteProduct(product.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-brand">
          <h1>SALESCORE</h1>
        </div>
        <div className="nav-links">
          <button 
            className={view === 'products' ? 'active' : ''}
            onClick={() => setView('products')}
          >
            Productos
          </button>
          <button 
            className={view === 'cart' ? 'active' : ''}
            onClick={() => setView('cart')}
          >
            Carrito ({cart.length})
          </button>
          <button 
            className={view === 'admin' ? 'active' : ''}
            onClick={() => setView('admin')}
          >
            Admin Stock
          </button>
        </div>
      </nav>

      <main className="main-content">
        {error && <div className="error-message">{error}</div>}
        
        {loading ? (
          <div className="loading">Cargando productos...</div>
        ) : (
          <>
            {view === 'products' && renderProducts()}
            {view === 'cart' && renderCart()}
            {view === 'invoice' && renderInvoice()}
            {view === 'admin' && renderAdmin()}
          </>
        )}
      </main>
    </div>
  );
}

export default App;