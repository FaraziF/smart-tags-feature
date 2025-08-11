# Smart Tag Feature – 7 Critical Test Cases

📍 Feature Overview:  
The "Smart Tag" feature scans blog content entered by users and suggests relevant tags by matching predefined keywords in a case-insensitive manner.

---

## 🧪 Critical Test Cases for Automation

| # | Test Case Description | Test Input | Expected Output |
|---|------------------------|------------|-----------------|
| 1 | Detects WordPress-related tags | I love working with WordPress themes lately. | WordPress, Themes, Plugins |
| 2 | Detects marketing-related tags | Our marketing strategies boosted traffic. | Marketing, SEO, Content |
| 3 | Detects both WordPress and marketing tags together | WordPress is great and marketing is key. | WordPress, Themes, Plugins, Marketing, SEO, Content |
| 4 | Handles empty input or contains neither keyword |  "" | No suggestions available. |
| 5 | Ignores irrelevant content | We write applications in Python and JavaScript. | No specific tags found for your content. |
| 6 | Case-insensitive keyword match | WORDPRESS helps you win. | WordPress, Themes, Plugins |
| 7 | Handles punctuation and keyword symbols | He said: 'wordpress-plugins.' | WordPress, Themes, Plugins |

---