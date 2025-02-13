export default function isKeyInObject<T extends object>(
    value: unknown,
    target: T
): value is keyof T {
    return typeof value === 'string' && value in target
}
