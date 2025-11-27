import { supabase } from './supabase'

export interface User {
  id: string
  email: string
  role: 'customer' | 'seller'
  full_name?: string // for customers
  store_name?: string // for sellers
  phone?: string
  address?: string
  city?: string
  state?: string
  postal_code?: string
  country?: string
  created_at?: string
  updated_at?: string
  [key: string]: any
}

// Get user by ID
export const getUserById = async (userId: string, role?: 'customer' | 'seller'): Promise<User | null> => {
  try {
    if (role) {
      const table = role === 'seller' ? 'sellers' : 'customers';
      const { data, error } = await supabase
        .from(table)
        .select('*')
        .eq('id', userId)
        .single();

      if (error) throw error;
      return { ...data, role };
    }

    // If role not provided, try to find in sellers first, then customers
    const { data: sellerData } = await supabase
      .from('sellers')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (sellerData) return { ...sellerData, role: 'seller' };

    const { data: customerData } = await supabase
      .from('customers')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (customerData) return { ...customerData, role: 'customer' };

    return null;
  } catch (error) {
    console.error('Error fetching user:', error);
    return null;
  }
}

// Get user by email
export const getUserByEmail = async (email: string, role?: 'customer' | 'seller'): Promise<User | null> => {
  try {
    if (role) {
      const table = role === 'seller' ? 'sellers' : 'customers';
      const { data, error } = await supabase
        .from(table)
        .select('*')
        .eq('email', email)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return data ? { ...data, role } : null;
    }

    // Try both
    const { data: sellerData } = await supabase
      .from('sellers')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (sellerData) return { ...sellerData, role: 'seller' };

    const { data: customerData } = await supabase
      .from('customers')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (customerData) return { ...customerData, role: 'customer' };

    return null;
  } catch (error) {
    console.error('Error fetching user by email:', error);
    return null;
  }
}

// Create new user - Note: AuthContext handles this usually
export const createUser = async (user: User): Promise<User | null> => {
  try {
    const table = user.role === 'seller' ? 'sellers' : 'customers';
    // Remove role from the data object before inserting if it's not a column
    const { role, ...userData } = user;

    const { data, error } = await supabase
      .from(table)
      .insert([userData])
      .select()
      .single();

    if (error) throw error;
    return { ...data, role };
  } catch (error) {
    console.error('Error creating user:', error);
    return null;
  }
}

// Update user
export const updateUser = async (userId: string, updates: Partial<User>, role: 'customer' | 'seller'): Promise<User | null> => {
  try {
    const table = role === 'seller' ? 'sellers' : 'customers';
    const { role: _, ...updateData } = updates;

    const { data, error } = await supabase
      .from(table)
      .update(updateData)
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return { ...data, role };
  } catch (error) {
    console.error('Error updating user:', error);
    return null;
  }
}

// Delete user
export const deleteUser = async (userId: string, role: 'customer' | 'seller'): Promise<boolean> => {
  try {
    const table = role === 'seller' ? 'sellers' : 'customers';
    const { error } = await supabase
      .from(table)
      .delete()
      .eq('id', userId);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error deleting user:', error);
    return false;
  }
}
