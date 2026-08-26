import jwt from 'jsonwebtoken'
export const accessTokenFunction = async function (id:string) {
    const payload = {
        id:id
    }
    const token = jwt.sign(payload,'access',{
        expiresIn:'15m'
    })

    return token;
}

export const refreshTokenFunction = async function (id:string) {
     const payload = {
        id:id
    }
    const token = jwt.sign(payload,'refresh',{
        expiresIn:'2d'
    })

    return token;
}