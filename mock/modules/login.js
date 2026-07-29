// 模拟用户基础信息
const USER_INFO = {
  ID: 1,
  UID: '123456789',
  userName: 'admin',
  nickName: '小不点',
  birth: '2021-01-01',
  avatar: 'https://i.postimg.cc/15038Rxn/4.png',
  roleID: '0',
  roleName: '管理员',
  phone: '13269110806',
  wechat: 'xiaohubai',
  email: 'xiaohubai@outlook.com',
  state: 0,
  motto: '前进的苦，是在于人要逼着自己开辟新的痛苦领域'
}

const TOKEN = 'mock-token.' + 'x'.repeat(40)

const ok = (data = {}) => ({ code: 0, msg: '成功', data, traceID: 'mock-' + Date.now() })
const fail = (msg = '失败') => ({ code: 1, msg, data: null })

// 图形验证码（固定 base64，仅用于演示）
const CAPTCHA_BASE64 =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAeAQMAAAB73tT0AAAABlBMVEX///8AAABVwtN+AAAAAXRSTlMAQObYZgAAABVJREFUeNpj+M8AATEaGBgYJgYGAD/9AwAFWgT5Vj1fWwAAAABJRU5ErkJggg=='

export default [
  {
    url: '/api/v1/login',
    method: 'post',
    response: ({ body }) => {
      const { username, password } = body || {}
      if (username === 'admin' && password === '123456') {
        return ok({ ...USER_INFO, token: TOKEN, refreshToken: TOKEN })
      }
      return fail('用户名或密码错误')
    }
  },
  {
    url: '/api/v1/captcha',
    method: 'get',
    response: () =>
      ok({
        captchaID: 'mock-captcha-id',
        picPath: CAPTCHA_BASE64,
        captchaLength: 6
      })
  }
]
