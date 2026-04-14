// 此处用来存放所有登录相关的接口请求
import request from '@/utils/request'
// 1.获取图形验证码
export const getPicCodeApi = () => {
  return request.get('http://smart-shop.itheima.net/index.php?s=/api/captcha/image', {
    headers: {
      platform: 'H5'
    }
  })
}
// 2.获取短信验证码
export const postPicCode = (captchaCode, captchaKey, mobile) => {
  return request.post('http://smart-shop.itheima.net/index.php?s=/api/captcha/sendSmsCaptcha', {
    form: {
      captchaCode,
      captchaKey,
      mobile
    }
  },
  {
    headers: {
      platform: 'H5'
    }
  }
  )
}
// 3.手机验证码登录
export const codeLogin = (mobile, smsCode) => {
  return request.post('http://smart-shop.itheima.net/index.php?s=/api/passport/login', {
    form: {
      isParty: false,
      mobile,
      partyData: {},
      smsCode
    }
  }, {
    headers: {
      platform: 'H5'
    }
  }
  )
}
