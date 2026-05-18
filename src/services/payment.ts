interface PaymentParams {
  orderId: string;
  amount: number;
  method: string;
}

interface PaymentResult {
  success: boolean;
  transactionId?: string;
  message?: string;
}

/**
 * 创建支付
 */
export const createPayment = async (
  params: PaymentParams
): Promise<PaymentResult> => {
  // 模拟支付流程
  return new Promise((resolve) => {
    setTimeout(() => {
      // 模拟90%支付成功率
      const success = Math.random() > 0.1;
      resolve({
        success,
        transactionId: success ? 'TXN' + Date.now() : undefined,
        message: success ? '支付成功' : '支付失败',
      });
    }, 1500);
  });
};
