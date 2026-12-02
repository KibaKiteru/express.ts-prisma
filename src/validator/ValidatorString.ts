class ValidatorString {
	/**
	 * Returns true if the string length is greater than or equal to `min`.
	 * @param str - String to test
	 * @param min - Minimum expected length
	 */
	static min(str: string, min: number): boolean {
		return str.length >= min;
	}

	/**
	 * Returns true if the string length is less than or equal to `max`.
	 * @param str - String to test
	 * @param max - Maximum allowed length
	 */
	static max(str: string, max: number): boolean {
		return str.length <= max;
	}

	/**
	 * Returns true if the string length is between `min` and `max` (inclusive).
	 * @param str - String to test
	 * @param min - Minimum length
	 * @param max - Maximum length
	 */
	static length(str: string, min: number, max: number): boolean {
		return ValidatorString.min(str, min) && ValidatorString.max(str, max);
	}

	/**
	 * Checks that the string contains only letters (A-Z, a-z).
	 * @param str - String to test
	 */
	static isAlpha(str: string): boolean {
		return /^[a-zA-Z]+$/.test(str);
	}

	/**
	 * Checks that the string is alphanumeric (letters and digits), case-insensitive.
	 * @param str - String to test
	 */
	static isAlphanumeric(str: string): boolean {
		return /^[a-z0-9]+$/i.test(str);
	}

	/**
	 * Checks that the string contains only digits.
	 * @param str - String to test
	 */
	static isDigit(str: string): boolean {
		return /^\d+$/.test(str);
	}

	/**
	 * Returns true if the string is entirely lowercase.
	 * @param str - String to test
	 */
	static isLowercase(str: string): boolean {
		return str === str.toLowerCase();
	}

	/**
	 * Returns true if the string is entirely uppercase.
	 * @param str - String to test
	 */
	static isUppercase(str: string): boolean {
		return str === str.toUpperCase();
	}

	/**
	 * Quick password check: length between 6 and 100 and only alphanumeric characters and an uppercase letter and a lowercase letter.
	 * @param str - Password to test
	 */
	static checkPassword(str: string): boolean {
		return (
			ValidatorString.length(str, 6, 100) &&
			ValidatorString.isAlphanumeric(str) &&
			/.*[A-Z].*/.test(str) &&
			/.*[a-z].*/.test(str) &&
			/.*\d.*/.test(str)
		);
	}
}

export default ValidatorString;
