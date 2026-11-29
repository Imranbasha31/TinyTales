import { describe, it, expect } from 'vitest';

// Price calculation utilities
function calculateDiscount(price: number, discountPercent: number): number {
  if (discountPercent <= 0 || discountPercent > 100) return 0;
  return Math.round(price * (discountPercent / 100));
}

function calculateFinalPrice(price: number, discountPercent: number): number {
  const discount = calculateDiscount(price, discountPercent);
  return price - discount;
}

function calculateShipping(subtotal: number): number {
  const FREE_SHIPPING_THRESHOLD = 999;
  const STANDARD_SHIPPING = 50;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
}

function calculateTax(subtotal: number): number {
  const TAX_RATE = 0.18;
  return Math.round(subtotal * TAX_RATE);
}

function calculateOrderTotal(
  subtotal: number,
  discount: number,
  shippingMethod: 'standard' | 'express'
): { subtotal: number; discount: number; shipping: number; tax: number; total: number } {
  const shipping = shippingMethod === 'express' ? 99 : calculateShipping(subtotal - discount);
  const taxableAmount = subtotal - discount;
  const tax = calculateTax(taxableAmount);
  const total = subtotal - discount + shipping + tax;
  
  return {
    subtotal,
    discount,
    shipping,
    tax,
    total,
  };
}

describe('Price Calculations', () => {
  describe('calculateDiscount', () => {
    it('should return 0 for 0% discount', () => {
      expect(calculateDiscount(1000, 0)).toBe(0);
    });

    it('should calculate 10% discount correctly', () => {
      expect(calculateDiscount(1000, 10)).toBe(100);
    });

    it('should calculate 50% discount correctly', () => {
      expect(calculateDiscount(1000, 50)).toBe(500);
    });

    it('should return 0 for negative discount', () => {
      expect(calculateDiscount(1000, -10)).toBe(0);
    });

    it('should return 0 for discount > 100%', () => {
      expect(calculateDiscount(1000, 150)).toBe(0);
    });

    it('should handle decimal prices', () => {
      expect(calculateDiscount(999.99, 10)).toBe(100);
    });
  });

  describe('calculateFinalPrice', () => {
    it('should return original price for 0% discount', () => {
      expect(calculateFinalPrice(1000, 0)).toBe(1000);
    });

    it('should calculate final price with discount', () => {
      expect(calculateFinalPrice(1000, 20)).toBe(800);
    });

    it('should not go below 0', () => {
      expect(calculateFinalPrice(100, 150)).toBe(100);
    });
  });

  describe('calculateShipping', () => {
    it('should return 0 for orders above threshold', () => {
      expect(calculateShipping(1000)).toBe(0);
      expect(calculateShipping(2000)).toBe(0);
    });

    it('should return standard shipping for orders below threshold', () => {
      expect(calculateShipping(500)).toBe(50);
      expect(calculateShipping(998)).toBe(50);
    });

    it('should return 0 at exact threshold', () => {
      expect(calculateShipping(999)).toBe(0);
    });

    it('should return 0 for 0 subtotal', () => {
      expect(calculateShipping(0)).toBe(0);
    });
  });

  describe('calculateTax', () => {
    it('should calculate 18% GST correctly', () => {
      expect(calculateTax(1000)).toBe(180);
    });

    it('should round tax amount', () => {
      expect(calculateTax(100)).toBe(18);
      expect(calculateTax(555)).toBe(100); // 555 * 0.18 = 99.9 -> 100
    });

    it('should return 0 for 0 subtotal', () => {
      expect(calculateTax(0)).toBe(0);
    });
  });

  describe('calculateOrderTotal', () => {
    it('should calculate total for standard shipping with discount', () => {
      const result = calculateOrderTotal(1500, 200, 'standard');
      expect(result.subtotal).toBe(1500);
      expect(result.discount).toBe(200);
      expect(result.shipping).toBe(0); // Free shipping above 999
      expect(result.tax).toBe(234); // (1500-200) * 0.18 = 234
      expect(result.total).toBe(1534); // 1300 + 0 + 234
    });

    it('should calculate total for standard shipping with shipping charge', () => {
      const result = calculateOrderTotal(500, 0, 'standard');
      expect(result.subtotal).toBe(500);
      expect(result.discount).toBe(0);
      expect(result.shipping).toBe(50);
      expect(result.tax).toBe(90); // 500 * 0.18 = 90
      expect(result.total).toBe(640); // 500 + 50 + 90
    });

    it('should calculate total for express shipping', () => {
      const result = calculateOrderTotal(1000, 100, 'express');
      expect(result.subtotal).toBe(1000);
      expect(result.discount).toBe(100);
      expect(result.shipping).toBe(99);
      expect(result.tax).toBe(162); // (1000-100) * 0.18 = 162
      expect(result.total).toBe(1161); // 900 + 99 + 162
    });

    it('should handle zero discount', () => {
      const result = calculateOrderTotal(1000, 0, 'standard');
      expect(result.discount).toBe(0);
      expect(result.shipping).toBe(0);
    });

    it('should handle large discount', () => {
      const result = calculateOrderTotal(1000, 500, 'standard');
      expect(result.discount).toBe(500);
      expect(result.shipping).toBe(0);
      expect(result.tax).toBe(90); // (1000-500) * 0.18 = 90
      expect(result.total).toBe(590); // 500 + 0 + 90
    });
  });
});

describe('Coupon Validation', () => {
  interface Coupon {
    code: string;
    discountType: 'percentage' | 'fixed';
    discountValue: number;
    minimumOrder: number;
    maximumDiscount?: number;
    usageLimit: number;
    usedCount: number;
    expiryDate: Date;
    isActive: boolean;
  }

  function validateCoupon(coupon: Coupon, subtotal: number): { valid: boolean; discount: number; error?: string } {
    if (!coupon.isActive) {
      return { valid: false, discount: 0, error: 'Coupon is not active' };
    }

    if (new Date() > coupon.expiryDate) {
      return { valid: false, discount: 0, error: 'Coupon has expired' };
    }

    if (coupon.usedCount >= coupon.usageLimit) {
      return { valid: false, discount: 0, error: 'Coupon usage limit exceeded' };
    }

    if (subtotal < coupon.minimumOrder) {
      return { valid: false, discount: 0, error: `Minimum order of ₹${coupon.minimumOrder} required` };
    }

    let discount = 0;
    if (coupon.discountType === 'percentage') {
      discount = Math.round(subtotal * (coupon.discountValue / 100));
      if (coupon.maximumDiscount && discount > coupon.maximumDiscount) {
        discount = coupon.maximumDiscount;
      }
    } else {
      discount = coupon.discountValue;
    }

    return { valid: true, discount };
  }

  describe('validateCoupon', () => {
    const validCoupon = {
      code: 'TEST10',
      discountType: 'percentage' as const,
      discountValue: 10,
      minimumOrder: 500,
      maximumDiscount: 200,
      usageLimit: 100,
      usedCount: 5,
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      isActive: true,
    };

    it('should validate a valid coupon', () => {
      const result = validateCoupon(validCoupon, 1000);
      expect(result.valid).toBe(true);
      expect(result.discount).toBe(100);
    });

    it('should reject expired coupon', () => {
      const expiredCoupon = { ...validCoupon, expiryDate: new Date(Date.now() - 86400000) };
      const result = validateCoupon(expiredCoupon, 1000);
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Coupon has expired');
    });

    it('should reject inactive coupon', () => {
      const inactiveCoupon = { ...validCoupon, isActive: false };
      const result = validateCoupon(inactiveCoupon, 1000);
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Coupon is not active');
    });

    it('should reject coupon exceeding usage limit', () => {
      const maxedCoupon = { ...validCoupon, usedCount: 100, usageLimit: 100 };
      const result = validateCoupon(maxedCoupon, 1000);
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Coupon usage limit exceeded');
    });

    it('should reject coupon below minimum order', () => {
      const result = validateCoupon(validCoupon, 300);
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Minimum order of ₹500 required');
    });

    it('should apply maximum discount cap', () => {
      const result = validateCoupon(validCoupon, 5000);
      expect(result.valid).toBe(true);
      expect(result.discount).toBe(200); // Capped at maximumDiscount
    });

    it('should handle fixed amount coupons', () => {
      const fixedCoupon = { ...validCoupon, discountType: 'fixed' as const, discountValue: 100 };
      const result = validateCoupon(fixedCoupon, 1000);
      expect(result.valid).toBe(true);
      expect(result.discount).toBe(100);
    });
  });
});