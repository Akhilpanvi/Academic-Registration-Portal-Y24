import { cookies } from 'next/headers'

export const PORTAL_SESSION_COOKIE = 'klef_portal_session'

export async function getPortalUser() {
  const cookieStore = await cookies()
  const token = cookieStore.get(PORTAL_SESSION_COOKIE)?.value
  if (!token) return null

  if (token.startsWith('admin-session-')) {
    return {
      id: 'admin-98494XXXXX',
      username: '98494XXXXX',
      name: 'G. Bhaanu Sai',
      role: 'admin',
    }
  }

  // Student session
  return {
    id: 'student-98494XXXXX',
    username: '98494XXXXX',
    name: 'Anirudh Varma',
    role: 'student',
    cluster: 'Cluster 2',
  }
}
