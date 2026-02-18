// src/localization/i18n.js
/**
 * Internationalization Module
 * Handles multi-language support for the game
 */

class I18n {
    constructor() {
        this.currentLanguage = 'en';
        this.translations = {};
        this.supportedLanguages = ['en', 'pt-br', 'es', 'fr'];
        this.fallbackLanguage = 'en';
    }

    /**
     * Initialize i18n with translations
     * @param {Object} translationData - Translation object by language
     */
    initialize(translationData) {
        this.translations = translationData;
        this.setLanguageFromBrowser();
    }

    /**
     * Set language based on browser settings
     */
    setLanguageFromBrowser() {
        const browserLang = navigator.language || navigator.userLanguage;
        const simpleLang = browserLang.split('-')[0];

        if (this.supportedLanguages.includes(browserLang)) {
            this.currentLanguage = browserLang;
        } else if (this.supportedLanguages.includes(simpleLang)) {
            this.currentLanguage = simpleLang;
        } else {
            this.currentLanguage = this.fallbackLanguage;
        }

        // Check localStorage for saved language preference
        const savedLanguage = localStorage.getItem('survivor_language');
        if (savedLanguage && this.supportedLanguages.includes(savedLanguage)) {
            this.currentLanguage = savedLanguage;
        }
    }

    /**
     * Get translated string
     * @param {string} key - Translation key (e.g., 'menu.playButton')
     * @param {Object} params - Parameters for string interpolation
     * @returns {string} Translated string
     */
    translate(key, params = {}) {
        const keys = key.split('.');
        let translation = this.translations[this.currentLanguage];

        for (const k of keys) {
            if (translation && typeof translation === 'object') {
                translation = translation[k];
            } else {
                return this.getFallbackTranslation(key, params);
            }
        }

        if (typeof translation !== 'string') {
            return this.getFallbackTranslation(key, params);
        }

        return this.interpolateParams(translation, params);
    }

    /**
     * Get fallback translation from default language
     * @param {string} key - Translation key
     * @param {Object} params - Parameters for interpolation
     * @returns {string} Fallback translation
     */
    getFallbackTranslation(key, params) {
        const keys = key.split('.');
        let translation = this.translations[this.fallbackLanguage];

        for (const k of keys) {
            if (translation && typeof translation === 'object') {
                translation = translation[k];
            } else {
                return key; // Return key if translation not found
            }
        }

        return this.interpolateParams(translation || key, params);
    }

    /**
     * Interpolate parameters in translation string
     * @param {string} str - String with placeholders {{param}}
     * @param {Object} params - Parameters object
     * @returns {string} Interpolated string
     */
    interpolateParams(str, params) {
        return str.replace(/\{\{(\w+)\}\}/g, (match, key) => {
            return params[key] !== undefined ? params[key] : match;
        });
    }

    /**
     * Set current language
     * @param {string} language - Language code (e.g., 'en', 'pt-br')
     */
    setLanguage(language) {
        if (this.supportedLanguages.includes(language)) {
            this.currentLanguage = language;
            localStorage.setItem('survivor_language', language);
        }
    }

    /**
     * Get current language
     * @returns {string} Current language code
     */
    getLanguage() {
        return this.currentLanguage;
    }

    /**
     * Get all supported languages
     * @returns {Array} Array of supported language codes
     */
    getSupportedLanguages() {
        return this.supportedLanguages;
    }

    /**
     * Alias for translate() method
     * @param {string} key - Translation key
     * @param {Object} params - Parameters
     * @returns {string} Translated string
     */
    t(key, params = {}) {
        return this.translate(key, params);
    }
}

// Export singleton instance
const i18n = new I18n();
