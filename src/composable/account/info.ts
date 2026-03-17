export interface UserInfo {
  userId: string
  orginfo: string
  phone: string
  ext: EXT
}
export interface EXT {
  userInfo: UserInfoItem
}

export interface UserInfoItem {
  avatar: string
  email: string
  externalUserId: string
  gender: number
  id: string
  loginIp: string
  name: string
  nickName: string
  phone: string
  username: string
}
export interface UpdateUserInfoQuery {
  nickName: string
}
