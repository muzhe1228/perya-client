import { postReq } from "./http";
import {
  isPlayerApiMockEnabled,
  mockLoginUser,
  mockUserBalance,
  mockUserDetails,
} from "./playerApi.mock";
import type {
  UserBalanceRespVO,
  UserDetailsRespVO,
  UserLoginReqVO,
  UserLoginRespVO,
} from "@/types/playerApi";

export const USER_LOGIN_PATH = "/api/user/login";
export const USER_DETAILS_PATH = "/api/user/details";
export const USER_BALANCE_PATH = "/api/user/balance";

export function loginUser(
  body: UserLoginReqVO,
  signal?: AbortSignal,
): Promise<UserLoginRespVO> {
  if (isPlayerApiMockEnabled()) return mockLoginUser(body, signal);
  return postReq<UserLoginRespVO>(USER_LOGIN_PATH, body, { signal });
}

export function fetchUserDetails(signal?: AbortSignal): Promise<UserDetailsRespVO> {
  if (isPlayerApiMockEnabled()) return mockUserDetails(signal);
  return postReq<UserDetailsRespVO>(USER_DETAILS_PATH, {}, { signal });
}

export function fetchUserBalance(signal?: AbortSignal): Promise<UserBalanceRespVO> {
  if (isPlayerApiMockEnabled()) return mockUserBalance(signal);
  return postReq<UserBalanceRespVO>(USER_BALANCE_PATH, {}, { signal });
}