# Portable recipe format v1

An import accepts the raw recipe object below, a wrapper with format "pantry-table-recipe", version 1 and recipe object, or a full backup with format "pantry-table-backup", version 1 and recipes array.

## Required fields
- title: text.
- quantity: object: base, min, max, step (positive numbers, base within range), unit (text), optional initial (default selection).
- ingredients: array of {name, amount, unit}. amount is the quantity at the base scale, as a number or literal string such as "To taste". fixed true disables scaling for a numeric quantity. Optional group groups ingredients.
- steps: array of {text, photos} (photos optional; also accepts plain step strings).

## Optional
id (unique identifier), category, description, source (http/https link), notes, personalNotes, favourite, cover (photo array), ingredientPhotos (photo array). Photos are base64 JPEG/PNG/WebP data URLs; 20 per section, each up to 2.5 million characters. The app compresses added photos. Do not generate fictitious photo data.

Advanced ingredient fields: round (positive rounding increment), rangeMax (upper end for whole-number range), variants (map optionID:choiceID to alternative numeric base quantity), hideWhen (map option ID to a choice ID). Options: array of {id, label, default, choices: {choiceID: displayLabel}, stepVariants: {choiceID: {zeroBasedStepIndex: alternative text}}}. Keep variants declarative, never use executable code or formulas. The legacy wine stock text token is specific to the seed chicken recipe.

## Instructions for generating new recipes with ChatGPT
Generate one valid JSON recipe compatible with this schema. Use metric and Australian English. Preserve ingredient amounts, cooking times, temperatures and original source link. Clearly label estimates in notes. Use numeric base quantities and fixed true for amounts that must not scale. Never scale cooking times. Prefer common ingredients. Include no HTML or executable script. Use the smallest practical quantity range and appropriate slider step. Ask for clarification when base quantities are absent. Use empty photo arrays; real photos are added by the user.

Do not assume automatic conversion of existing arbitrary HTML JavaScript: review imported text and enter correct numeric quantities in the editor.
