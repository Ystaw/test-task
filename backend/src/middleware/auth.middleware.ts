import { Request, Response, NextFunction } from 'express'
import jwt, { JwtPayload } from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET
if (!JWT_SECRET) throw new Error('JWT_SECRET is not defined')

interface AuthPayload extends JwtPayload {
    userId: number
}

declare global {
    namespace Express {
        interface Request {
            user?: AuthPayload
        }
    }
}

type AuthError = { status: 401; message: string }

const getTokenFromHeader = (header: string | undefined): string | AuthError => {
    if (!header) return { status: 401, message: 'Missing authorization header' }

    const [type, token] = header.split(' ')
    if (type !== 'Bearer' || !token) {
        return { status: 401, message: 'Invalid token format' }
    }

    return token
}

const verifyToken = (token: string): AuthPayload | AuthError => {
    try {
        return jwt.verify(token, JWT_SECRET) as AuthPayload
    } catch {
        return { status: 401, message: 'Invalid or expired token' }
    }
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const tokenOrError = getTokenFromHeader(req.headers.authorization)

    if (typeof tokenOrError === 'object' && 'status' in tokenOrError) {
        return res.status(tokenOrError.status).json({ message: tokenOrError.message })
    }

    const payloadOrError = verifyToken(tokenOrError)

    if (typeof payloadOrError === 'object' && 'status' in payloadOrError) {
        return res.status(payloadOrError.status).json({ message: payloadOrError.message })
    }

    req.user = payloadOrError
    next()
}