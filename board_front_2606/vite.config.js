import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server:{
    //도커 컨테이너 외부에서 접근 가능하도록 설정
    host: true,
    //특정 포트 설정
    port: 4000,
    proxy:{
      '/api':{
        // target:"http://localhost:8383" //(port) 서버주소
        target:"http://backend-service-name:8080" //(port) 서버주소
          ,changeOrigin:true //요청헤더의 Host도 변경
          ,secure:false //https 지원 여부
          ,rewrite:(path) => path.replace(/^\/api/,'')
      }
    }
  }
})
