import request from '@/utils/request';
import type {
  AuthResponse,
  SendCodeParams,
  RegisterParams,
  LoginParams,
  User,
} from '@/types/auth';

/**
 * 发送验证码
 */
export const sendVerificationCode = async (
  params: SendCodeParams
): Promise<void> => {
  return request.post('/auth/send-code', params);
};

/**
 * 用户注册
 */
export const register = async (
  params: RegisterParams
): Promise<AuthResponse> => {
  return request.post('/auth/register', params);
};

/**
 * 用户登录
 */
export const login = async (params: LoginParams): Promise<AuthResponse> => {
  return request.post('/auth/login', params);
};

/**
 * 获取当前用户信息
 */
export const getCurrentUser = async (): Promise<User> => {
  return request.get('/auth/me');
};

/**
 * 退出登录
 */
export const logout = async (): Promise<void> => {
  return request.post('/auth/logout');
};
