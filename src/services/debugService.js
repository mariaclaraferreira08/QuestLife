const enabled = import.meta.env.DEV

function log(level, area, action, details = {}) {
    if (!enabled) return

    const method = console[level] || console.log

    method.call(console, `[QuestLife][${area}]`, {
        action,
        ...details,
        time: new Date().toLocaleTimeString()
    })
}

function summarize(result) {
    if (result === null) return { result: 'null' }
    if (result === undefined) return { result: 'undefined' }

    if (typeof result === 'object') {
        if (typeof result.success === 'boolean') {
            return {
                success: result.success,
                ...(result.reason ? { reason: result.reason } : {})
            }
        }

        return { result: 'object' }
    }

    if (['boolean', 'number', 'string'].includes(typeof result)) {
        return { result }
    }

    return { result: typeof result }
}

function track(service, area, methods) {
    if (!enabled || !service) return service

    for (const methodName of methods) {
        const original = service[methodName]

        if (typeof original !== 'function' || original.__questLifeTracked) {
            continue
        }

        const wrapped = function (...args) {
            log('info', area, `${methodName}: iniciado`)

            let result

            try {
                result = original.apply(this, args)
            } catch (error) {
                log('error', area, `${methodName}: erro`, {
                    message: error instanceof Error ? error.message : String(error)
                })
                throw error
            }

            if (result && typeof result.then === 'function') {
                return result.then(value => {
                    log(
                        value?.success === false ? 'warn' : 'info',
                        area,
                        `${methodName}: concluído`,
                        summarize(value)
                    )
                    return value
                }).catch(error => {
                    log('error', area, `${methodName}: erro`, {
                        message: error instanceof Error ? error.message : String(error)
                    })
                    throw error
                })
            }

            log(
                result?.success === false ? 'warn' : 'info',
                area,
                `${methodName}: concluído`,
                summarize(result)
            )

            return result
        }

        wrapped.__questLifeTracked = true
        service[methodName] = wrapped
    }

    return service
}

export default { enabled, log, track }
