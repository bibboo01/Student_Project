import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(req: NextRequest) {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })
    const { pathname } = req.nextUrl
    
    // Protected routes that require authentication
    const protectedRoutes = ['/dashboard', '/admin', '/teacher', '/student', '/profile']
    const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))
    
    if (isProtectedRoute) {
        // No token → redirect to login
        if (!token) {
            return NextResponse.redirect(new URL('/login', req.url))
        }
        
        // Check role-based access
        const userRole = token.role as string
        
        if (pathname.startsWith('/admin') && userRole !== 'admin') {
            return NextResponse.redirect(new URL('/unauthorized', req.url))
        }
        if (pathname.startsWith('/teacher') && userRole !== 'teacher') {
            return NextResponse.redirect(new URL('/unauthorized', req.url))
        }
        if (pathname.startsWith('/student') && userRole !== 'student') {
            return NextResponse.redirect(new URL('/unauthorized', req.url))
        }
    }
    
    return NextResponse.next()
}
export const config = {
    matcher: ['/dashboard/:path*', '/admin/:path*', '/teacher/:path*', '/student/:path*', '/profile/:path*'],
}