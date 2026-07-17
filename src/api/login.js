import request from '@/utils/request'
// 1.获取图形验证码
export const getPicCodeApi = () => {
  return request.get('/captcha/image', {
    headers: { platform: 'H5' }
  })
}
// 2.获取短信验证码
export const postPicCode = (captchaCode, captchaKey, mobile) => {
  return request.post('/captcha/sendSmsCaptcha', {
    form: { captchaCode, captchaKey, mobile }
  }, {
    headers: { platform: 'H5' }
  })
}
// 3.手机验证码登录
export const codeLogin = (mobile, smsCode) => {
  return request.post('/passport/login', {
    form: { isParty: false, mobile, partyData: {}, smsCode }
  }, {
    headers: { platform: 'H5' }
  })
}
