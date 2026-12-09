// 로그인, 회원가입 요청값
import client from "./client.ts";

export interface Credentials {
    email: string
    password: string
}

// 내 정보 응답
export interface Me {
    email: string
}

// 회원가입
export const signup = (data: Credentials) => client.post('/auth/signup', data)

// 로그인: 성공하면 서버가 세션 쿠키(JSESSIONID)를 내려줌
// 이후 요청부터는 브라우저가 쿠키를 자동으로 붙여서 로그인 상태로 인식됨
export const login = (data: Credentials) => client.post('/auth/login', data)

// 내 정보 조회
export async function getMe(): Promise<Me> {
    const res = await client.get<Me>('/users/me')
    return res.data
}

// 로그아웃
export async function logout(): Promise<void> {
    await client.post('/auth/logout')
}
