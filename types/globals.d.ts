export {}

export type Roles = "user" | 'moderator' | 'admin'

declare global {
    interface CustomJwtSessionClaims {
        metadata : {
            role? : Roles
        }
    }
} 