import client from "./client"

// 로그인, 회원가입 요청값
export interface Credentials {
    email: string
    password: string
}

// 회원가입
export const signup = (data: Credentials) => client.post('/api/auth/signup', data)

// 로그인: 성공하면 서버가 세션 쿠키(JSESSIONID)를 내려줌
// 이후 요청부터는 브라우저가 쿠키를 자동으로 붙여서 로그인 상태로 인식됨
export const login = (data: Credentials) => client.post('/api/auth/login', data)