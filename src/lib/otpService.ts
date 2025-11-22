// Simple OTP service
// In a real app, this would send OTP via SMS using a service like Twilio

interface OTPStore {
  [phone: string]: {
    code: string;
    expiresAt: number;
  };
}

const otpStore: OTPStore = {};

export const generateOTP = (phone: string): string => {
  // Generate a 6-digit OTP
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes expiry
  
  otpStore[phone] = { code, expiresAt };
  
  console.log(`OTP for ${phone}: ${code}`); // In production, send via SMS
  return code;
};

export const verifyOTP = (phone: string, code: string): boolean => {
  const otp = otpStore[phone];
  
  if (!otp) {
    return false;
  }
  
  if (Date.now() > otp.expiresAt) {
    delete otpStore[phone];
    return false;
  }
  
  if (otp.code !== code) {
    return false;
  }
  
  delete otpStore[phone];
  return true;
};

export const resendOTP = (phone: string): string => {
  delete otpStore[phone];
  return generateOTP(phone);
};

export const checkPhoneExists = async (phone: string): Promise<boolean> => {
  try {
    // Import supabase here to avoid circular dependency
    const { supabase } = await import('./supabase');
    
    if (!supabase?.from) {
      // If supabase is not configured, accept any phone
      console.log('Supabase not configured, allowing OTP');
      return true;
    }

    const cleanPhone = phone.replace(/\D/g, ''); // Remove all non-digits
    
    try {
      // Try to fetch all users and check locally (safer approach)
      const { data, error } = await supabase
        .from('users')
        .select('phone');

      if (error) {
        console.warn('Error fetching users:', error.message);
        // If query fails, allow OTP (better UX than blocking)
        return true;
      }

      if (!data) {
        return true;
      }

      // Check if any user has this phone number
      const phoneExists = data.some((user: any) => {
        if (!user.phone) return false;
        const userPhone = user.phone.replace(/\D/g, '');
        return userPhone === cleanPhone;
      });

      return phoneExists;
    } catch (queryError) {
      console.warn('Query error:', queryError);
      return true; // Allow OTP if query fails
    }
  } catch (error) {
    console.warn('Error in checkPhoneExists:', error);
    return true; // Allow OTP if there's an error
  }
};

