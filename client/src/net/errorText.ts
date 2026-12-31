import { simplegoactor } from '../proto/clientProto';

const E = simplegoactor.client.ErrorCode;

const ERROR_TEXT_MAP: Record<number, string> = {
  [E.ERROR_CODE_OK]: '成功',
  [E.ERROR_CODE_UNKNOWN]: '未知系统错误',
  [E.ERROR_CODE_INVALID_PARAM]: '请求参数不合法',
  [E.ERROR_CODE_NOT_LOGGED_IN]: '尚未完成登录认证',
  [E.ERROR_CODE_SERVICE_UNAVAILABLE]: '游戏服务暂不可用，请稍后重试',
  [E.ERROR_CODE_CONFIG_NOT_FOUND]: '玩法配置未找到',
  [E.LOGIN_INVALID_ACCOUNT]: '账号格式不合法（需为 2~32 位字母/数字/下划线）',
  [E.LOGIN_TOKEN_INVALID]: '登录凭证无效或已过期，请重新登录',
  [E.LOGIN_ACCOUNT_BLOCKED]: '该账号已被封禁',
  [E.LOGIN_ALREADY_ONLINE]: '账号已在其他设备登录',
  [E.LOGIN_NEED_CREATE_ROLE]: '请先创建角色',
  [E.ROLE_ALREADY_EXISTS]: '该账号已创建过角色',
  [E.ROLE_NICKNAME_INVALID]: '昵称长度需在 1~16 个字符之间',
  [E.LOBBY_COINS_NOT_ENOUGH]: '铜钱不足（需至少满足本场 5 倍底分准入要求）',
  [E.LOBBY_ALREADY_IN_ROOM]: '您已在未结束的房间中，请先返回或退出原房间',
  [E.LOBBY_NOT_IN_ROOM]: '您当前不在任何房间内',
  [E.LOBBY_ROOM_NOT_FOUND]: '房间号不存在或已解散',
  [E.LOBBY_ROOM_FULL]: '房间人数已满（4/4）',
  [E.LOBBY_AREA_NOT_FOUND]: '区域场次不存在',
  [E.LOBBY_AREA_FULL]: '当前场次人数已满，请稍后再试',
  [E.LOBBY_NOT_IN_CUSTOM_AREA]: '请先进入自定场后再操作',
  [E.LOBBY_ROOM_PASSWORD_WRONG]: '自定房密码错误',
  [E.LOBBY_BASE_MONEY_INVALID]: '所选底分档位无效',
  [E.LOBBY_HISTORY_NOT_FOUND]: '战绩或录像记录不存在',
  [E.MALL_GOOD_NOT_FOUND]: '商城商品不存在',
  [E.MALL_BEANS_NOT_ENOUGH]: '大洋不足，请在运维后台充值大洋',
  [E.MALL_COUNT_INVALID]: '购买数量不合法',
  [E.ROOM_GAME_ALREADY_BEGAN]: '对局已经开始，禁止退出或重复加入',
  [E.ROOM_STATE_INVALID]: '当前牌桌阶段不允许执行此操作',
  [E.ROOM_NOT_YOUR_TURN]: '尚未轮到您出牌或操作',
  [E.ROOM_INVALID_TILE]: '手牌中不存在该麻将牌',
  [E.ROOM_ACTION_NOT_AVAILABLE]: '当前无可执行的碰/杠/自摸胡/过操作',
  [E.ROOM_DICE_NOT_YOUR_TURN]: '尚未轮到您掷骰子',
  [E.CHAT_CONTENT_INVALID]: '消息内容为空或超出长度限制',
  [E.CHAT_QUICK_ID_INVALID]: '快捷短语编号无效',
  [E.CHAT_EMOJI_ID_INVALID]: '表情编号无效',
  [E.CHAT_VOICE_INVALID]: '语音数据为空、超时长或超出体积上限',
  [E.CHAT_SPEAKER_NOT_ENOUGH]: '世界喇叭不足，请先到商城购买金币套餐获赠喇叭',
};

export function getErrorText(code: number | null | undefined, fallback?: string): string {
  if (!code) return '';
  return ERROR_TEXT_MAP[code] || fallback || `操作失败（错误码 ${code}）`;
}
