import { GoogleLogin, useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';


export function Langding(){
    const login = useGoogleLogin({
    flow: 'auth-code', // Dùng Authorization Code Flow
    redirect_uri: 'http://localhost:8000/auth/google/callback', // Backend nhận code
    onSuccess: async (codeResponse) => {
      console.log('Code từ Google:', codeResponse.code);

      // Gửi code đến backend
      const res = await axios.post('http://localhost:8000/login-google', {
        code: codeResponse.code,
      });

      console.log('Đăng nhập thành công:', res.data);
      // Backend sẽ set cookie HttpOnly → tự động gửi ở các request sau
    },
    onError: (error) => {
      console.error('Lỗi đăng nhập:', error);
    },
  });
 const handle = async () => {
    await axios.get('http://localhost:8000/users/check', { withCredentials: true });
 }


  return (
    <>
    <button onClick={() => login()}>
      Đăng nhập bằng Google
    </button>
    <button onClick={() => handle()}>
      check cookie
    </button>

    </>
  );
};
