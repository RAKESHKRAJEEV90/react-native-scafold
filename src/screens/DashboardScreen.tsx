/**
 * Dashboard Screen
 *
 * Shows user's dashboard with key metrics and recent orders.
 * Demonstrates:
 * - Fetching data from API service
 * - Loading states
 * - Error handling
 * - Grid layouts
 * - FlatList for displaying lists
 *
 * Web equivalent: Dashboard / Admin panel view
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  RefreshControl,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/src/types/navigation';
import { Dashboard, Order, Product } from '@/src/types/models';
import { useAuth } from '@/src/contexts/AuthContext';
import apiService from '@/src/services/api';
import Button from '@/src/components/Button';
import Card from '@/src/components/Card';

type DashboardScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export default function DashboardScreen({ navigation }: DashboardScreenProps) {
  const { user, logout } = useAuth();

  // Data state
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  // UI state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  /**
   * Fetch dashboard data
   *
   * This combines multiple API calls to get all data for the dashboard
   */
  const fetchDashboardData = async () => {
    try {
      setError(null);

      // Fetch in parallel for better performance
      const [dashboardRes, ordersRes, productsRes] = await Promise.all([
        apiService.getDashboard(),
        apiService.getOrders(1, 5), // Get first 5 orders
        apiService.getProducts(1, 6), // Get first 6 products
      ]);

      if (dashboardRes.success && dashboardRes.data) {
        setDashboard(dashboardRes.data);
      }

      if (ordersRes.success && ordersRes.data?.items) {
        setOrders(ordersRes.data.items);
      }

      if (productsRes.success && productsRes.data?.items) {
        setProducts(productsRes.data.items);
      }

      if (!dashboardRes.success) {
        setError(dashboardRes.error?.message || 'Failed to load dashboard');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
      console.error('Error fetching dashboard:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  /**
   * Load data on component mount
   *
   * Web equivalent: useEffect(() => { fetchData() }, [])
   */
  useEffect(() => {
    fetchDashboardData();
  }, []);

  /**
   * Handle refresh
   * Pull-to-refresh functionality
   */
  const handleRefresh = () => {
    setRefreshing(true);
    fetchDashboardData();
  };

  /**
   * Handle logout
   */
  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  /**
   * Loading state
   */
  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Loading dashboard...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back!</Text>
            <Text style={styles.userName}>{user?.name || 'User'}</Text>
          </View>
          <Button
            title="Logout"
            onPress={handleLogout}
            variant="secondary"
          />
        </View>

        {/* Error State */}
        {error && (
          <Card>
            <View style={styles.errorBox}>
              <Text style={styles.errorTitle}>Error Loading Data</Text>
              <Text style={styles.errorMessage}>{error}</Text>
              <Button
                title="Try Again"
                onPress={handleRefresh}
                variant="primary"
              />
            </View>
          </Card>
        )}

        {/* Key Metrics */}
        {dashboard && (
          <Card>
            <Text style={styles.sectionTitle}>Key Metrics</Text>

            <View style={styles.metricsGrid}>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Total Revenue</Text>
                <Text style={styles.metricValue}>
                  ${dashboard.totalRevenue.toLocaleString()}
                </Text>
              </View>

              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Total Orders</Text>
                <Text style={styles.metricValue}>
                  {dashboard.totalOrders.toLocaleString()}
                </Text>
              </View>

              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Customers</Text>
                <Text style={styles.metricValue}>
                  {dashboard.totalCustomers.toLocaleString()}
                </Text>
              </View>

              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Conversion Rate</Text>
                <Text style={styles.metricValue}>
                  {dashboard.conversionRate.toFixed(2)}%
                </Text>
              </View>
            </View>
          </Card>
        )}

        {/* Recent Orders */}
        {orders.length > 0 && (
          <Card>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Orders</Text>
              <Button
                title="View All"
                onPress={() => navigation.navigate('Settings')}
                variant="secondary"
              />
            </View>

            {orders.map((order) => (
              <View key={order.id} style={styles.orderItem}>
                <View style={styles.orderInfo}>
                  <Text style={styles.orderId}>Order #{order.id.slice(-6)}</Text>
                  <Text style={styles.orderDate}>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </Text>
                </View>

                <View style={styles.orderDetails}>
                  <Text style={styles.orderPrice}>
                    ${order.totalPrice.toFixed(2)}
                  </Text>
                  <View
                    style={[
                      styles.statusBadge,
                      styles[
                        `status${order.status.charAt(0).toUpperCase() + order.status.slice(1)}` as keyof typeof styles
                      ],
                    ]}
                  >
                    <Text style={styles.statusText}>
                      {order.status.toUpperCase()}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </Card>
        )}

        {/* Featured Products */}
        {products.length > 0 && (
          <Card>
            <Text style={styles.sectionTitle}>Featured Products</Text>

            <View style={styles.productsGrid}>
              {products.map((product) => (
                <View key={product.id} style={styles.productCard}>
                  <View style={styles.productImage}>
                    <Text style={styles.imageText}>{product.name}</Text>
                  </View>
                  <Text style={styles.productName} numberOfLines={2}>
                    {product.name}
                  </Text>
                  <View style={styles.productFooter}>
                    <Text style={styles.productPrice}>
                      ${product.price.toFixed(2)}
                    </Text>
                    <Text style={styles.productRating}>⭐ {product.rating}</Text>
                  </View>
                </View>
              ))}
            </View>
          </Card>
        )}

        {/* Quick Actions */}
        <Card>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <Button
            title="View All Products"
            onPress={() => console.log('Navigate to products')}
            variant="primary"
          />
          <Button
            title="View All Orders"
            onPress={() => console.log('Navigate to orders')}
            variant="secondary"
          />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    color: '#666',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  errorBox: {
    backgroundColor: '#ffebee',
    borderRadius: 8,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FF3B30',
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#c62828',
    marginBottom: 8,
  },
  errorMessage: {
    fontSize: 14,
    color: '#c62828',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  metricBox: {
    flex: 1,
    minWidth: '48%',
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  metricLabel: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  orderDate: {
    fontSize: 13,
    color: '#999',
  },
  orderDetails: {
    alignItems: 'flex-end',
    gap: 8,
  },
  orderPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  statusCompleted: {
    backgroundColor: '#e8f5e9',
  },
  statusPending: {
    backgroundColor: '#fff3e0',
  },
  statusCancelled: {
    backgroundColor: '#ffebee',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  productCard: {
    flex: 1,
    minWidth: '31%',
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  productImage: {
    height: 120,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    padding: 8,
  },
  productFooter: {
    paddingHorizontal: 8,
    paddingBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  productRating: {
    fontSize: 12,
    color: '#ff9800',
  },
});
