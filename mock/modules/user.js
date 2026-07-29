// 与 mock/modules/login.js 保持一致的用户信息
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

// 可被 update 修改的内存副本，模拟后端持久化
let store = { ...USER_INFO }

const ok = (data = {}) => ({ code: 0, msg: '成功', data, traceID: 'mock-' + Date.now() })
const fail = (msg = '失败') => ({ code: 1, msg, data: null })

export default [
  {
    url: '/api/v1/get/userInfo',
    method: 'get',
    response: () => ok({ ...store })
  },
  {
    url: '/api/v1/update/userInfo',
    method: 'post',
    response: ({ body }) => {
      store = { ...store, ...body }
      return ok({ ...store })
    }
  },
  {
    url: '/api/v1/update/password',
    method: 'post',
    response: ({ body }) => {
      if (body && body.oldPassword === '123456') {
        return ok({})
      }
      return fail('原密码错误')
    }
  }
]
