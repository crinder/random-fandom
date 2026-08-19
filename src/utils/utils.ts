/**
 * Generates a URL-friendly slug from a given string.
 * It converts the string to lowercase, normalizes accented characters (Spanish/etc.),
 * and replaces spaces and invalid characters with hyphens.
 * 
 * @param text The input string to convert into a slug.
 * @returns The generated slug.
 */
export function generateSlug(text: string): string {
    return text
        .toString()
        .toLowerCase()
        .normalize('NFD') // splits accented characters into their base character and accent diacritics
        .replace(/[\u0300-\u036f]/g, '') // remove accent marks
        .trim()
        .replace(/\s+/g, '-') // replace spaces with -
        .replace(/[^\w\-]+/g, '') // remove all non-word characters except -
        .replace(/\-\-+/g, '-'); // replace multiple - with a single -
}
