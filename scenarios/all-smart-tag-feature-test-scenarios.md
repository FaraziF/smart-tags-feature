# Smart Tag Feature – Test Scenarios

> Navigate to: https://thrivethemes.com/challenges/qa/thrivethemes-qa-challenge.html  
> This "Smart Tag" feature scans user-generated text and assigns relevant tags based on predefined keywords.  
> Logic rules:
> - If input includes "WordPress", suggest: **WordPress, Themes, Plugins**
> - If input includes "marketing", suggest: **Marketing, SEO, Content**
> - If both are present, suggest only: **WordPress, Themes, Plugins**
> - If neither or empty input, return: **No suggestions available**
> - Matching is case-insensitive

---


## ✅ Positive Test Cases

| # | Test Input | Expected Output |
|---|------------|-----------------|
| 1 | “I love working with WordPress themes lately.” | WordPress, Themes, Plugins |
| 2 | “Our marketing strategies boosted traffic.” | Marketing, SEO, Content |
| 3 | “WordPress is great and marketing is key.” | WordPress, Themes, Plugins, Marketing, SEO, Content |

---

## ❌ Negative Test Cases

| # | Test Input | Expected Output |
|---|------------|-----------------|
| 4 | "" (Without input click Suggest Tags Button) | Input is empty. Please type something. |
| 5 | null (programmatic null value) | No specific tags found for your content. |
| 6 | "We write applications in Python and JavaScript." | No specific tags found for your content. |
| 7 | "Word press and market king are interesting words." (split words) | No specific tags found for your content. |

---

## ⚠️ Boundary & Edge Test Cases

| # | Test Input | Expected Output |
|---|------------|-----------------|
| 8  | A 10,000-character string with “wordpress” in the middle | WordPress, Themes, Plugins |
| 9  | “WORDPRESS helps you win.” (uppercase) | WordPress, Themes, Plugins |
| 10 | “We used MarkETING and SEo tools.” (mixed case) | No specific tags found for your content. |
| 11 | “He said: ‘wordpress-plugins.’” (keywords joined with symbols) | WordPress, Themes, Plugins |

---

## 🔀 Combined Keyword Test Cases

| # | Test Input | Expected Output |
|---|------------|-----------------|
| 12 | “We use WordPress for marketing campaigns.” | WordPress, Themes, Plugins |
| 13 | “Marketing and WordPress go hand-in-hand.” | WordPress, Themes, Plugins |
| 14 | “Marketing... then a long paragraph... then WordPress.” | WordPress, Themes, Plugins |
| 15 | “Tools: WordPress, SEO, Plugins, Themes, Content, Marketing.” | WordPress, Themes, Plugins |
| 16 | “Marketing focused.” (Only marketing-related) | No specific tags found for your content. |
