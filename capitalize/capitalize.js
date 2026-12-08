export function capitalizer(input) {
    if (typeof input !== "string" || !input) return input;
    return input.replace(input[0], input[0].toUpperCase());
}