import fs from 'node:fs'
export default [
  {
    url: '/api/user/info',
    method: 'get',
    response: () => {
      fs.appendFileSync('/tmp/probe-hits.txt', 'hit\n')
      return { code: 0, msg: 'ok', data: { id: 1, name: 'admin' } }
    }
  }
]
