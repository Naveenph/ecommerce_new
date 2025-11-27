import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order, CartItem } from '../types';

interface OrderContextType {
    orders: Order[];
    createOrder: (items: CartItem[], total: number, paymentMethod: Order['paymentMethod'], customerName?: string, shippingAddress?: Order['shippingAddress'], userId?: string) => Promise<string>;
    updateOrderStatus: (orderId: string, status: Order['status']) => void;
    getPendingOrders: () => Order[];
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [orders, setOrders] = useState<Order[]>([]);

    // Load orders from localStorage on mount
    useEffect(() => {
        const savedOrders = localStorage.getItem('orders');
        if (savedOrders) {
            try {
                const parsed = JSON.parse(savedOrders);
                // Convert date strings back to Date objects
                const hydrated = parsed.map((o: any) => ({
                    ...o,
                    date: new Date(o.date)
                }));
                setOrders(hydrated);
            } catch (e) {
                console.error("Failed to parse orders", e);
            }
        }
    }, []);

    // Save orders to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('orders', JSON.stringify(orders));
    }, [orders]);

    // Listen for storage changes (cross-tab sync)
    useEffect(() => {
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'orders' && e.newValue) {
                try {
                    const parsed = JSON.parse(e.newValue);
                    const hydrated = parsed.map((o: any) => ({
                        ...o,
                        date: new Date(o.date)
                    }));
                    setOrders(hydrated);
                } catch (error) {
                    console.error("Failed to sync orders", error);
                }
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const createOrder = async (items: CartItem[], total: number, paymentMethod: Order['paymentMethod'], customerName: string = 'Guest Customer', shippingAddress?: Order['shippingAddress'], userId?: string) => {
        const newOrder: Order = {
            id: Math.random().toString(36).substring(2, 9).toUpperCase(),
            items,
            total,
            paymentMethod,
            date: new Date(),
            status: 'pending', // Default status is pending approval
            customerName,
            shippingAddress,
            userId
        };

        setOrders(prev => [newOrder, ...prev]);
        return newOrder.id;
    };

    const updateOrderStatus = (orderId: string, status: Order['status']) => {
        setOrders(prev => prev.map(order =>
            order.id === orderId ? { ...order, status } : order
        ));
    };

    const getPendingOrders = () => {
        return orders.filter(order => order.status === 'pending');
    };

    return (
        <OrderContext.Provider value={{ orders, createOrder, updateOrderStatus, getPendingOrders }}>
            {children}
        </OrderContext.Provider>
    );
};

export const useOrders = () => {
    const context = useContext(OrderContext);
    if (context === undefined) {
        throw new Error('useOrders must be used within an OrderProvider');
    }
    return context;
};
