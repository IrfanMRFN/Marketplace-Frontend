import { useState, useEffect } from 'react';
import { productService } from './services/productService';
import { authService } from './services/authService';
import type { Product } from './types/Product';
import Login from './components/Login';

export default function App() {

  // STATE MANAGEMENT
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!authService.getToken());
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // THE EFFECT
  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchData = async () => {
      try {
        const data = await productService.getAllProducts();
        setProducts(data); // Save the data into React's memory! 
      } catch (err) {
        console.error("API Fetch Error:", err);
        setError("Failed to fetch products. Is your .NET API running?");
      } finally {
        setIsLoading(false); // Stop the loading spinner regardless of success or failure
      }
    };

    fetchData();
  }, [isAuthenticated]); // Re-run if the authentication status changes

  // Logout Handler
  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setProducts([]);
  };

  // CONDITIONAL UI RENDERING
  if (!isAuthenticated) {
    return <Login onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  if (isLoading) return <div style={{ padding: '20px' }}>Loading marketplace data...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red' }}>{error}</div>;

  // THE MAIN UI
  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Marketplace Admin</h1>
        <button onClick={handleLogout} style={{ padding: '8px 16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>
      <p>Live data from .NET 10 & SQL Server:</p>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {products.map((product) => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', minWidth: '200px' }}>
            <h3 style={{ margin: '0 0 10px 0' }}>{product.name}</h3>
            <p style={{ margin: '0 0 10px 0', color: '#666' }}>{product.description}</p>
            <p style={{ margin: 0, fontWeight: 'bold' }}>Price: ${product.price.toFixed(2)}</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '0.9em', color: product.stockQuantity > 0 ? 'green' : 'red' }}>
              Stock: {product.stockQuantity}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}