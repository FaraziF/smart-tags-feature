# Instructions: Smart Tag Feature

This codebase implements a simplified "Smart Tag" feature for blog post content. AI coding agents should follow these project-specific instructions to ensure correct behavior and maintainability.

---

## 1. Feature Overview

- **Purpose:**  
  Suggest relevant tags for a blog post based on user input, using simple keyword matching (not real AI).
- **UI Elements:**  
  - `textarea#postContentInput`: User enters blog content here.
  - `button#suggestTagsButton`: Triggers tag suggestion.
  - `div#suggestedTagsOutput`: Displays suggested tags.

## 2. Tag Suggestion Logic

- **Keyword Matching (Case-Insensitive):**
  - If input contains `"WordPress"`:  
    Suggest **WordPress, Themes, Plugins**
  - If input contains `"marketing"`:  
    Suggest **Marketing, SEO, Content**
  - If both keywords are present:  
    Suggest all six tags, no duplicates (order: WordPress, Themes, Plugins, Marketing, SEO, Content)
  - If neither keyword is present or input is empty:  
    Display **No suggestions available**
- **Display:**  
  Tags should be shown as a comma-separated list or as individual "pills" in `#suggestedTagsOutput`.

## 3. Implementation Patterns

- **Event Handling:**  
  - Listen for `click` on `#suggestTagsButton`.
  - Read value from `#postContentInput` on click.
- **Case-Insensitive Search:**  
  - Use `.toLowerCase()` or equivalent for matching.
- **No External Dependencies:**  
  - All logic should be implemented in vanilla JS/HTML/CSS for this mock.
- **Testing:**  
  - Ensure all four logic branches are covered (WordPress only, marketing only, both, neither).

## 4. Example

```html
<textarea id="postContentInput"></textarea>
<button id="suggestTagsButton">Suggest Tags</button>
<div id="suggestedTagsOutput"></div>
```

```js
// On button click, analyze textarea and update output div per rules above
```

---

## 5. References

- See `index.html` and `script.js` for main logic and UI.
- Review test cases (if present) in `tests/` for expected behaviors.

---

**Feedback:**  
If any UI element, logic branch, or display pattern is unclear, specify which part needs