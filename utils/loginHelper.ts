import CryptoJS from 'crypto-js';
import { app_login } from '@/api/login/index';
// import { showDebugToast } from '@/utils/debugToast';

const AES_KEY_BASE64 = process.env.NODE_ENV === 'development' ? 'SB8NvaBJEglJltRczLaSvNZlXUN2qs71vcTUKEN2iJM=' : 'KtlPh9ZVePQDE5Y22Lj4czCLBEGvPpZ7tjPN7yhc+LU=';

function base64ToWordArray(base64Str: string) {
  const parsedWordArray = CryptoJS.enc.Base64.parse(base64Str);
  return parsedWordArray;
}

// AES-256-CBC加密函数，返回Base64字符串
export function aesEncrypt(plainText: string, keyBase64: string, ivBase64: string): string {
  const key = base64ToWordArray(keyBase64);
  const iv = base64ToWordArray(ivBase64);
  const encrypted = CryptoJS.AES.encrypt(plainText, key, {
    iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  });
  return encrypted.toString();
}

// function pseudoRandomGenerator(nBytes: number) {
//   const array = new Uint8Array(nBytes);
//   for (let i = 0; i < nBytes; i++) {
//     array[i] = Math.floor(Math.random() * 256);
//   }
//   return array;
// }

export function generateIvBase64(): string {
  try {
    const array = new Uint8Array(16);
    for (let i = 0; i < 16; i++) {
      array[i] = Math.floor(Math.random() * 256);
    }
    const iv = CryptoJS.lib.WordArray.create(array as any);
    return iv.toString(CryptoJS.enc.Base64);
  } catch (e) {
    console.error('generateIvBase64 error:', e);
    // showDebugToast(`generateIvBase64 error:${e}`);
    return '';
  }
}

/**
 * 调用登录接口
 * @param idcard 身份证号
 */
export async function loginWithToken(idcard: string) {
  // showDebugToast('开始登录');
  // 生成随机IV
  const ivBase64 = generateIvBase64();
  console.log('ivBase64', ivBase64);
  // showDebugToast(`ivBase64:${ivBase64}`);
  // 明文格式：身份证 + '$_$' + 10位时间戳
  const timestamp10 = Math.floor(Date.now() / 1000).toString();
  console.log('timestamp10', timestamp10);
  // showDebugToast(`timestamp10:${timestamp10}`);
  const plainText = `${idcard}$_$${timestamp10}`;
  // showDebugToast(`plainText:${plainText}`);
  // 加密 tokenRaw
  const encryptedToken = aesEncrypt(plainText, AES_KEY_BASE64, ivBase64);
  console.log('encryptedToken', encryptedToken);
  // showDebugToast(`encryptedToken:${encryptedToken}`);
  // 构造登录参数
  const loginParams = {
    iv: ivBase64,
    token: encryptedToken
    // login_id: idcard,  // 按需填充，接口非必填
    // user_id: idcard    // 身份证号作为user_id
    // password: ''       // 可空
  };
  console.log('loginParams', loginParams);
  // console.log('开始接口调用');
  // showDebugToast(`开始接口调用:${loginParams}`);
  app_login(loginParams)
    .then((res) => {
      console.log('登录成功');
      uni.setStorageSync('token', res.token);
      // showDebugToast(`token：${res.token}`);
      uni.redirectTo({ url: '/pages/approval/index' });
    })
    .catch((err) => {
      console.log('err', err);
      // showDebugToast(`登录接口返回err：${JSON.stringify(err)}`);
    })
    .finally(() => {
      console.log('调用完成');
      // showDebugToast(`调用完成`);
    });
}
