import useApp from '../app/use-app'
const apps = useApp()

const requestName = apps.requestName.value

export const WEEK_TEXT_MAP = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

// 客服工具
export const SERVICE_TOOLS_GATEWAY = `${requestName}/web`
