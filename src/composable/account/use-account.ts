import useFetch from '@/fetch/use-fetch'
import { Result } from '@/types/fetch'
import { UserInfo, UpdateUserInfoQuery } from './info'
import { SERVICE_TOOLS_GATEWAY } from '../constant'

const fetch = useFetch()

export const useAccount = () => {
  // 获取账户信息
  const getInfo = () => {
    return fetch.get<Result<UserInfo>>(`/app/${SERVICE_TOOLS_GATEWAY}/uaa/auth/userinfo`)
  }
  // 更新用户信息
  const updateUserInfo = (params: Partial<UpdateUserInfoQuery>) => {
    return fetch.post<Result<boolean>>(`/app/${SERVICE_TOOLS_GATEWAY}/command/travelOwl/update`, params)
  }

  return {
    getInfo,
    updateUserInfo,
  }
}
