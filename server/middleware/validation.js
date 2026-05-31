import validator from 'validator'
import { createError } from '../utils/error.js'

export const validateCreateClient = (req, res, next) => {
    const { firstName, lastName, username, phone, email } = req.body

    if (!firstName || !lastName || !username || !phone) {
        return next(createError(400, 'Make sure to provide all required fields (firstName, lastName, username, phone)'))
    }

    if (email && !validator.isEmail(email)) {
        return next(createError(400, 'Invalid email address'))
    }

    next()
}

export const validateCreateEmployee = (req, res, next) => {
    const { firstName, lastName, username, password, phone, email } = req.body

    if (!firstName || !lastName || !username || !password || !phone) {
        return next(createError(400, 'Make sure to provide all required fields (firstName, lastName, username, password, phone)'))
    }

    if (email && !validator.isEmail(email)) {
        return next(createError(400, 'Invalid email address'))
    }

    next()
}

export const validateUpdateUser = (req, res, next) => {
    const { firstName, lastName, username, phone, email } = req.body
    const hasUpdateField = [firstName, lastName, username, phone, email].some((field) => field !== undefined && field !== '')

    if (!hasUpdateField) {
        return next(createError(400, 'Provide at least one field to update'))
    }

    if (email && !validator.isEmail(email)) {
        return next(createError(400, 'Invalid email address'))
    }

    next()
}
