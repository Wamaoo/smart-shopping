<template>
  <div class="login">
    <van-nav-bar title="登录" left-arrow @click-left="$router.back()" />
    <div class="form">
      <van-field v-model="mobile" label="手机号" placeholder="请输入手机号" type="tel" maxlength="11" />
      <van-field v-model="picCode" label="图形验证码" placeholder="请输入图形验证码" maxlength="6">
        <template #button>
          <img :src="picCodeUrl" @click="getPicCode" style="height:36px;cursor:pointer" />
        </template>
      </van-field>
      <van-field v-model="smsCode" label="短信验证码" placeholder="请输入短信验证码" maxlength="6">
        <template #button>
          <van-button size="small" type="primary" @click="sendSmsCode" :disabled="smsTime > 0">
            {{ smsTime > 0 ? `${smsTime}s后重发` : '获取验证码' }}
          </van-button>
        </template>
      </van-field>
      <div class="btn-box">
        <van-button type="danger" block round @click="handleLogin">登录</van-button>
      </div>
    </div>
  </div>
</template>

<script>
import { getPicCodeApi, postPicCode, codeLogin } from '@/api/login'
import { setInfo } from '@/utils/storage'
export default {
  name: 'LoginPage',
  data () {
    return {
      mobile: '',
      picCode: '',
      smsCode: '',
      picCodeUrl: '',
      captchaKey: '',
      smsTime: 0
    }
  },
  created () {
    this.getPicCode()
  },
  methods: {
    async getPicCode () {
      const res = await getPicCodeApi()
      this.picCodeUrl = res.data.base64
      this.captchaKey = res.data.captchaKey
    },
    async sendSmsCode () {
      if (this.smsTime > 0) return
      if (!this.mobile || !this.picCode) {
        this.$toast('请填写手机号和图形验证码')
        return
      }
      await postPicCode(this.picCode, this.captchaKey, this.mobile)
      this.$toast('发送成功')
      this.smsTime = 60
      const timer = setInterval(() => {
        this.smsTime--
        if (this.smsTime <= 0) clearInterval(timer)
      }, 1000)
    },
    async handleLogin () {
      if (!this.mobile || !this.smsCode) {
        this.$toast('请填写完整信息')
        return
      }
      const res = await codeLogin(this.mobile, this.smsCode)
      setInfo(res.data)
      const backUrl = this.$route.query.backUrl || '/'
      this.$router.replace(backUrl)
    }
  }
}
</script>

<style lang="less" scoped>
.form {
  padding: 20px;
}
.btn-box {
  margin-top: 30px;
  padding: 0 10px;
}
</style>
