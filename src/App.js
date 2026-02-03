import React, { useState, useTransition } from 'react';

// Sample product data
const PRODUCTS = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 89.99, rating: 4.5 },
  { id: 2, name: 'Running Shoes', category: 'Sports', price: 129.99, rating: 4.8 },
  { id: 3, name: 'Coffee Maker', category: 'Home', price: 79.99, rating: 4.3 },
  { id: 4, name: 'Laptop Stand', category: 'Electronics', price: 49.99, rating: 4.6 },
  { id: 5, name: 'Yoga Mat', category: 'Sports', price: 34.99, rating: 4.7 },
  { id: 6, name: 'Desk Lamp', category: 'Home', price: 45.99, rating: 4.4 },
  { id: 7, name: 'Bluetooth Speaker', category: 'Electronics', price: 59.99, rating: 4.5 },
  { id: 8, name: 'Water Bottle', category: 'Sports', price: 24.99, rating: 4.6 },
  { id: 9, name: 'Throw Pillow', category: 'Home', price: 29.99, rating: 4.2 },
  { id: 10, name: 'Phone Case', category: 'Electronics', price: 19.99, rating: 4.1 },
  { id: 11, name: 'Dumbbell Set', category: 'Sports', price: 89.99, rating: 4.9 },
  { id: 12, name: 'Wall Clock', category: 'Home', price: 39.99, rating: 4.3 },
  { id: 13, name: 'Keyboard', category: 'Electronics', price: 119.99, rating: 4.7 },
  { id: 14, name: 'Tennis Racket', category: 'Sports', price: 149.99, rating: 4.8 },
  { id: 15, name: 'Candle Set', category: 'Home', price: 34.99, rating: 4.5 },
];

// Simulate heavy filtering operation
const filterProducts = (products, searchTerm, category) => {
  // Artificially slow down to demonstrate useTransition
  const start = Date.now();
  while (Date.now() - start < 200) {
    // Simulate heavy computation
  }
  
  return products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'All' || product.category === category;
    return matchesSearch && matchesCategory;
  });
};

export default function ProductSearch() {
  const [searchInput, setSearchInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [isPending, startTransition] = useTransition();

  // Handle search input change
  const handleSearchChange = (e) => {
    const value = e.target.value;
    // Update input immediately (urgent update)
    setSearchInput(value);
    
    // Defer the search filtering (non-urgent update)
    startTransition(() => {
      setSearchTerm(value);
    });
  };

  // Handle category change
  const handleCategoryChange = (newCategory) => {
    startTransition(() => {
      setCategory(newCategory);
    });
  };

  // Filter products (this happens during transition)
  const filteredProducts = filterProducts(PRODUCTS, searchTerm, category);

  return (
    <div style={{
      fontFamily: '"Geist", -apple-system, BlinkMacSystemFont, sans-serif',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '24px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '40px',
          color: 'white'
        }}>
          <h1 style={{
            margin: '0 0 12px 0',
            fontSize: '36px',
            fontWeight: '700',
            letterSpacing: '-0.5px'
          }}>
            Product Search
          </h1>
          <p style={{
            margin: 0,
            fontSize: '16px',
            opacity: 0.9
          }}>
            Demo of useTransition for smooth UI updates
          </p>
        </div>

        {/* Search and Filters */}
        <div style={{
          padding: '32px 40px',
          borderBottom: '1px solid #e5e7eb'
        }}>
          {/* Search Input */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: '600',
              color: '#374151'
            }}>
              Search Products
            </label>
            <input
              type="text"
              value={searchInput}
              onChange={handleSearchChange}
              placeholder="Type to search..."
              style={{
                width: '100%',
                padding: '14px 16px',
                fontSize: '16px',
                border: '2px solid #e5e7eb',
                borderRadius: '12px',
                outline: 'none',
                transition: 'border-color 0.2s',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          {/* Category Filters */}
          <div>
            <label style={{
              display: 'block',
              marginBottom: '12px',
              fontSize: '14px',
              fontWeight: '600',
              color: '#374151'
            }}>
              Category
            </label>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {['All', 'Electronics', 'Sports', 'Home'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  style={{
                    padding: '10px 20px',
                    fontSize: '14px',
                    fontWeight: '600',
                    border: 'none',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    background: category === cat ? '#667eea' : '#f3f4f6',
                    color: category === cat ? 'white' : '#6b7280'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Loading Indicator */}
          {isPending && (
            <div style={{
              marginTop: '16px',
              padding: '12px',
              background: '#fef3c7',
              border: '1px solid #fbbf24',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <div style={{
                width: '16px',
                height: '16px',
                border: '2px solid #f59e0b',
                borderTopColor: 'transparent',
                borderRadius: '50%',
                animation: 'spin 0.6s linear infinite'
              }} />
              <span style={{ fontSize: '14px', color: '#92400e', fontWeight: '500' }}>
                Filtering products...
              </span>
            </div>
          )}
        </div>

        {/* Products Grid */}
        <div style={{
          padding: '40px',
          minHeight: '400px',
          opacity: isPending ? 0.6 : 1,
          transition: 'opacity 0.2s'
        }}>
          {filteredProducts.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: '#9ca3af'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
              <h3 style={{ margin: '0 0 8px 0', color: '#6b7280' }}>No products found</h3>
              <p style={{ margin: 0 }}>Try adjusting your search or filters</p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '24px'
            }}>
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  style={{
                    padding: '24px',
                    background: '#f9fafb',
                    border: '1px solid #e5e7eb',
                    borderRadius: '16px',
                    transition: 'all 0.3s',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{
                    width: '48px',
                    height: '48px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '12px',
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px'
                  }}>
                    {product.category === 'Electronics' ? '🎧' : 
                     product.category === 'Sports' ? '⚽' : '🏠'}
                  </div>
                  
                  <h3 style={{
                    margin: '0 0 8px 0',
                    fontSize: '18px',
                    fontWeight: '700',
                    color: '#111827'
                  }}>
                    {product.name}
                  </h3>
                  
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '12px'
                  }}>
                    <span style={{
                      fontSize: '12px',
                      fontWeight: '600',
                      color: '#6b7280',
                      padding: '4px 8px',
                      background: 'white',
                      borderRadius: '6px'
                    }}>
                      {product.category}
                    </span>
                    <span style={{ fontSize: '14px', color: '#f59e0b' }}>
                      {'★'.repeat(Math.floor(product.rating))}
                    </span>
                  </div>
                  
                  <div style={{
                    fontSize: '24px',
                    fontWeight: '700',
                    color: '#667eea'
                  }}>
                    ${product.price}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div style={{
          padding: '24px 40px',
          background: '#f9fafb',
          borderTop: '1px solid #e5e7eb',
          fontSize: '14px',
          color: '#6b7280'
        }}>
          <strong>Results:</strong> {filteredProducts.length} of {PRODUCTS.length} products
          {isPending && <span style={{ marginLeft: '12px', color: '#f59e0b' }}>⏳ Updating...</span>}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}