export const getFallbackName = (text) => {
    return text.split(' ', 2).reduce((a, b) => a=a+b[0], '').toUpperCase()
}