import { useState, useEffect } from 'react';
import apiClient from '../config/api';

/**
 * Custom Hook: useProducts
 * Handles all product-related API calls and state management
 */
export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetch all products
   */
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.get('/products');
      setProducts(response.data);
    } catch (err) {
      setError('No se pudieron cargar los productos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Create a new product
   */
  const createProduct = async (productData) => {
    try {
      setLoading(true);
      const response = await apiClient.post('/products', productData);
      setProducts([...products, response.data]);
      return response.data;
    } catch (err) {
      setError('Error al crear el producto');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update an existing product
   */
  const updateProduct = async (id, productData) => {
    try {
      setLoading(true);
      const response = await apiClient.put(`/products/${id}`, productData);
      setProducts(
        products.map((p) => (p.id === id ? response.data : p))
      );
      return response.data;
    } catch (err) {
      setError('Error al actualizar el producto');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Delete a product
   */
  const deleteProduct = async (id) => {
    try {
      setLoading(true);
      await apiClient.delete(`/products/${id}`);
      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      setError('Error al eliminar el producto');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Sell a product (decrease stock)
   */
  const sellProduct = async (id, quantity) => {
    try {
      setLoading(true);
      const response = await apiClient.post(`/products/${id}/sell`, {
        quantity,
      });
      setProducts(
        products.map((p) => (p.id === id ? response.data : p))
      );
      return response.data;
    } catch (err) {
      setError('Error al vender el producto');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    loading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    sellProduct,
  };
};
